import jwt from 'jsonwebtoken';
import { firebaseAdmin } from '../../config/firebase';
import { env } from '../../config/env';
import { User } from '../../models/User.model';
import { OTP } from '../../models/OTP.model';
import { RefreshToken } from '../../models/RefreshToken.model';
import { generateOTP } from '../../shared/utils/generateOTP';

async function tokens(user: any) {
  const accessToken = jwt.sign({ id: user._id.toString(), role: 'user' }, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as any,
  });
  const refreshToken = jwt.sign({ id: user._id.toString(), role: 'user' }, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as any,
  });
  await RefreshToken.create({
    userId: user._id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });
  return { accessToken, refreshToken };
}
export const authService = {
  async sendOtp(phone: string) {
    const otp = process.env.NODE_ENV === 'production' ? generateOTP() : '123456';
    await OTP.create({ phone, otp, expiresAt: new Date(Date.now() + 5 * 60 * 1000) });
    return { expiresIn: 300, testOtp: process.env.NODE_ENV === 'production' ? undefined : otp };
  },
  async verifyOtp(phone: string, otp: string) {
    const rec = await OTP.findOne({ phone, otp, isUsed: false, expiresAt: { $gt: new Date() } });
    if (!rec) throw new Error('Invalid or expired OTP');
    rec.isUsed = true;
    await rec.save();
    let user = await User.findOne({ phone });
    const isNewUser = !user;
    if (!user) user = await User.create({ phone, isVerified: true });
    return { ...(await tokens(user)), user: { ...user.toObject(), isNewUser } };
  },
  async googleLogin(input: any) {
    let email = input.email,
      name = input.name,
      avatar = input.avatar,
      googleId = input.googleId;
    if (input.idToken && firebaseAdmin.apps.length) {
      const decoded = await firebaseAdmin.auth().verifyIdToken(input.idToken);
      email = decoded.email;
      name = decoded.name;
      avatar = decoded.picture;
      googleId = decoded.uid;
    }
    if (!email || !googleId) throw new Error('Google email/googleId required');
    let user = await User.findOne({ $or: [{ email }, { googleId }] });
    const isNewUser = !user;
    if (!user) user = await User.create({ email, name, avatar, googleId, isVerified: true });
    return { ...(await tokens(user)), user: { ...user.toObject(), isNewUser } };
  },
  async refresh(refreshToken: string) {
    const saved = await RefreshToken.findOne({
      token: refreshToken,
      isRevoked: false,
      expiresAt: { $gt: new Date() },
    });
    if (!saved) throw new Error('Invalid refresh token');
    const accessToken = jwt.sign(
      { id: saved.userId.toString(), role: 'user' },
      env.JWT_ACCESS_SECRET,
      { expiresIn: env.JWT_ACCESS_EXPIRES_IN as any },
    );
    return { accessToken, refreshToken };
  },
  async logout(refreshToken: string) {
    await RefreshToken.updateOne({ token: refreshToken }, { isRevoked: true });
    return true;
  },
};

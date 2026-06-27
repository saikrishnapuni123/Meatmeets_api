export interface VerifyOtpDto {
  phone: string;
  otp: string;
}
export interface GoogleLoginDto {
  idToken?: string;
  email?: string;
  name?: string;
  googleId?: string;
  avatar?: string;
}

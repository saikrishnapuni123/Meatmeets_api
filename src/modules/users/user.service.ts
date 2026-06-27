import { User } from '../../models/User.model';
export const userService = {
  me: (id: string) => User.findById(id),
  update: (id: string, body: any) => User.findByIdAndUpdate(id, body, { new: true }),
  fcm: (id: string, fcmToken: string) => User.findByIdAndUpdate(id, { fcmToken }, { new: true }),
};

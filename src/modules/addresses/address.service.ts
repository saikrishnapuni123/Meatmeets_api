import { Address } from '../../models/Address.model';
import { User } from '../../models/User.model';
export const addressService = {
  list: (userId: string) => Address.find({ userId }),
  create: async (userId: string, body: any) => {
    if (body.isDefault) await Address.updateMany({ userId }, { isDefault: false });
    const a = await Address.create({ ...body, userId });
    if (a.isDefault) await User.findByIdAndUpdate(userId, { defaultAddressId: a._id });
    return a;
  },
  get: (userId: string, id: string) => Address.findOne({ _id: id, userId }),
  update: (userId: string, id: string, body: any) =>
    Address.findOneAndUpdate({ _id: id, userId }, body, { new: true }),
  remove: (userId: string, id: string) => Address.deleteOne({ _id: id, userId }),
  setDefault: async (userId: string, id: string) => {
    await Address.updateMany({ userId }, { isDefault: false });
    const a = await Address.findOneAndUpdate(
      { _id: id, userId },
      { isDefault: true },
      { new: true },
    );
    if (a) await User.findByIdAndUpdate(userId, { defaultAddressId: a._id });
    return a;
  },
};

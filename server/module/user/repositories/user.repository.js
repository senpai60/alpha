import { User } from "../models/User.model.js";

export class UserRepository {
  async findById(id) {
    return await User.findById(id);
  }

  async findByEmail(email, selectPassword = false) {
    if (selectPassword) {
      return await User.findOne({ email }).select("+password");
    }
    return await User.findOne({ email });
  }

  async create(userData) {
    return await User.create(userData);
  }

  async update(id, updateData) {
    return await User.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
  }

  async incrementStats(id, statsField, amount = 1) {
    return await User.findByIdAndUpdate(
      id,
      { $inc: { [`learningStats.${statsField}`]: amount } },
      { new: true }
    );
  }
}

export const userRepository = new UserRepository();

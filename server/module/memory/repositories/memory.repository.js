import { Memory } from "../models/Memory.model.js";

export class MemoryRepository {
  async findByUserId(userId) {
    return await Memory.findOne({ userId });
  }

  async create(memoryData) {
    return await Memory.create(memoryData);
  }

  async update(userId, updateData) {
    return await Memory.findOneAndUpdate(
      { userId },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );
  }
}

export const memoryRepository = new MemoryRepository();

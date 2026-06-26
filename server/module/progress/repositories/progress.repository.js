import { Progress } from "../models/Progress.model.js";

export class ProgressRepository {
  async findByUserId(userId) {
    return await Progress.findOne({ userId });
  }

  async create(progressData) {
    return await Progress.create(progressData);
  }

  async update(userId, updateData) {
    return await Progress.findOneAndUpdate(
      { userId },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );
  }

  async recordHistory(userId, historyItem) {
    return await Progress.findOneAndUpdate(
      { userId },
      { $push: { history: historyItem } },
      { new: true }
    );
  }
}

export const progressRepository = new ProgressRepository();

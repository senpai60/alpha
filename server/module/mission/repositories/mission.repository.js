import { Mission } from "../models/Mission.model.js";
import { MissionStreak } from "../models/MissionStreak.model.js";

export class MissionRepository {
  async findActiveToday(userId) {
    const now = new Date();
    return await Mission.findOne({
      userId,
      status: "pending",
      dueDate: { $gt: now },
    });
  }

  async findById(id) {
    return await Mission.findById(id);
  }

  async findAllByUserId(userId) {
    return await Mission.find({ userId }).sort({ createdAt: -1 });
  }

  async create(data) {
    return await Mission.create(data);
  }

  async update(id, updateData) {
    return await Mission.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
  }

  async findStreakByUserId(userId) {
    return await MissionStreak.findOne({ userId });
  }

  async createStreak(userId) {
    return await MissionStreak.create({ userId });
  }

  async updateStreak(userId, currentStreak, maxStreak, lastCompletedAt) {
    return await MissionStreak.findOneAndUpdate(
      { userId },
      { $set: { currentStreak, maxStreak, lastCompletedAt } },
      { new: true, upsert: true }
    );
  }
}

export const missionRepository = new MissionRepository();

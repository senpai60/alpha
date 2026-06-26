import { Analytics } from "../models/Analytics.model.js";

export class AnalyticsRepository {
  async incrementDaily(userId, date, fields) {
    return await Analytics.findOneAndUpdate(
      { userId, date },
      { $inc: fields },
      { new: true, upsert: true }
    );
  }

  async findByUserId(userId) {
    return await Analytics.find({ userId }).sort({ date: 1 });
  }

  async findGlobalStats() {
    return await Analytics.find({ userId: null }).sort({ date: 1 });
  }
}

export const analyticsRepository = new AnalyticsRepository();

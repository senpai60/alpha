import { analyticsRepository } from "../repositories/analytics.repository.js";

export class AnalyticsService {
  /**
   * Log chat usage: increments chatsCount, tokensUsed and response time
   */
  async logUsage({ userId = null, tokensUsed = 0, responseTime = 0 }) {
    const todayStr = this.getTodayDateString();
    
    // Increment specific user analytics
    if (userId) {
      await analyticsRepository.incrementDaily(userId, todayStr, {
        chatsCount: 1,
        tokensUsed,
        totalResponseTime: responseTime,
      });
    }

    // Increment global system analytics as well
    return await analyticsRepository.incrementDaily(null, todayStr, {
      chatsCount: 1,
      tokensUsed,
      totalResponseTime: responseTime,
    });
  }

  /**
   * Log daily completed missions
   */
  async logMissionCompletion(userId) {
    const todayStr = this.getTodayDateString();
    
    if (userId) {
      await analyticsRepository.incrementDaily(userId, todayStr, {
        missionsCompleted: 1,
      });
    }

    return await analyticsRepository.incrementDaily(null, todayStr, {
      missionsCompleted: 1,
    });
  }

  /**
   * Retrieve aggregated analytics for a user or global system
   */
  async getAnalyticsSummary(userId = null) {
    const statsList = userId 
      ? await analyticsRepository.findByUserId(userId)
      : await analyticsRepository.findGlobalStats();

    let totalChats = 0;
    let totalTokens = 0;
    let totalResponseTime = 0;
    let totalMissions = 0;

    statsList.forEach((stat) => {
      totalChats += stat.chatsCount || 0;
      totalTokens += stat.tokensUsed || 0;
      totalResponseTime += stat.totalResponseTime || 0;
      totalMissions += stat.missionsCompleted || 0;
    });

    const averageResponseTime = totalChats > 0 ? Math.round(totalResponseTime / totalChats) : 0;

    return {
      totalChats,
      totalTokensUsed: totalTokens,
      averageResponseTimeMs: averageResponseTime,
      totalMissionsCompleted: totalMissions,
      dailyBreakdown: statsList.map((stat) => ({
        date: stat.date,
        chats: stat.chatsCount,
        tokens: stat.tokensUsed,
        missions: stat.missionsCompleted,
        avgResponseTimeMs: stat.chatsCount > 0 ? Math.round(stat.totalResponseTime / stat.chatsCount) : 0,
      })),
    };
  }

  getTodayDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
}

export const analyticsService = new AnalyticsService();

import { missionRepository } from "../repositories/mission.repository.js";
import { userService } from "../../user/index.js";
import { analyticsService } from "../../analytics/index.js";
import { NotFoundError, BadRequestError } from "../../../common/errors/errors.js";

export class MissionService {
  async getTodayActiveMission(userId) {
    return await missionRepository.findActiveToday(userId);
  }

  async createMissionForUser(userId, missionData) {
    // Due date is set to the end of today (23:59:59)
    const dueDate = new Date();
    dueDate.setHours(23, 59, 59, 999);

    return await missionRepository.create({
      userId,
      title: missionData.title,
      description: missionData.description,
      category: missionData.category,
      dueDate,
    });
  }

  async completeMission(userId, missionId) {
    const mission = await missionRepository.findById(missionId);
    if (!mission || mission.userId.toString() !== userId.toString()) {
      throw new NotFoundError("Mission not found");
    }

    if (mission.status === "completed") {
      throw new BadRequestError("Mission already completed");
    }

    // 1. Update Mission
    const updatedMission = await missionRepository.update(missionId, {
      status: "completed",
      completedAt: new Date(),
    });

    // 2. Update Streak
    let streak = await missionRepository.findStreakByUserId(userId);
    if (!streak) {
      streak = await missionRepository.createStreak(userId);
    }

    const now = new Date();
    let currentStreak = streak.currentStreak;
    let maxStreak = streak.maxStreak;

    if (streak.lastCompletedAt) {
      if (this.isYesterday(streak.lastCompletedAt)) {
        currentStreak += 1;
      } else if (this.isToday(streak.lastCompletedAt)) {
        // Already completed a mission today, streak remains same
      } else {
        // Streak broken
        currentStreak = 1;
      }
    } else {
      currentStreak = 1;
    }

    if (currentStreak > maxStreak) {
      maxStreak = currentStreak;
    }

    await missionRepository.updateStreak(userId, currentStreak, maxStreak, now);

    // 3. Update User Statistics
    await userService.incrementMissions(userId).catch(err => 
      console.error("[Mission Service] Failed to increment user mission statistics:", err.message)
    );

    // 4. Log Analytics Completion in background
    analyticsService.logMissionCompletion(userId).catch(err =>
      console.error("[Mission Service] Failed to log mission completion in analytics:", err.message)
    );

    return {
      mission: updatedMission,
      streak: {
        currentStreak,
        maxStreak,
      },
    };
  }

  async getUserMissionsHistory(userId) {
    return await missionRepository.findAllByUserId(userId);
  }

  async getUserStreak(userId) {
    let streak = await missionRepository.findStreakByUserId(userId);
    if (!streak) {
      streak = await missionRepository.createStreak(userId);
    }
    return streak;
  }

  async generateDailyMission(userId) {
    // 1. Check if user already has active mission today
    const active = await this.getTodayActiveMission(userId);
    if (active) return active;

    // 2. Resolve circular import
    const { aiService } = await import("../../ai/index.js");
    const { conversationService } = await import("../../conversation/index.js");

    // Fetch user details for context
    const user = await userService.getUserById(userId);

    // Fetch user conversations to get context
    const convos = await conversationService.getUserConversations(userId);
    let recentHistoryText = "";
    if (convos.length > 0) {
      const messages = await conversationService.getRecentMessages(convos[0]._id || convos[0].id, 4);
      recentHistoryText = messages.map(m => m.content).join("\n");
    }

    const missionData = await aiService.generateMission(user, recentHistoryText);
    return await this.createMissionForUser(userId, missionData);
  }

  // Helper date utility methods
  isYesterday(date) {
    const today = new Date();
    const d = new Date(date);
    today.setHours(0, 0, 0, 0);
    d.setHours(0, 0, 0, 0);
    const diffTime = today.getTime() - d.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
  }

  isToday(date) {
    const today = new Date();
    const d = new Date(date);
    return today.toDateString() === d.toDateString();
  }
}

export const missionService = new MissionService();

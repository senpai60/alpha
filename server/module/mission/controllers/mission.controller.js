import { missionService } from "../services/mission.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const getMissions = async (req, res, next) => {
  try {
    const history = await missionService.getUserMissionsHistory(req.user.id);
    const streak = await missionService.getUserStreak(req.user.id);
    const active = await missionService.getTodayActiveMission(req.user.id);
    
    return sendSuccess(
      res,
      {
        active,
        streak: {
          currentStreak: streak.currentStreak,
          maxStreak: streak.maxStreak,
          lastCompletedAt: streak.lastCompletedAt,
        },
        history,
      },
      200,
      "Missions retrieved successfully"
    );
  } catch (error) {
    next(error);
  }
};

export const generateMission = async (req, res, next) => {
  try {
    const mission = await missionService.generateDailyMission(req.user.id);
    return sendSuccess(res, mission, 201, "Daily mission generated successfully");
  } catch (error) {
    next(error);
  }
};

export const completeMission = async (req, res, next) => {
  try {
    const result = await missionService.completeMission(req.user.id, req.params.id);
    return sendSuccess(res, result, 200, "Mission completed successfully");
  } catch (error) {
    next(error);
  }
};

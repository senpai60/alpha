import { analyticsService } from "../services/analytics.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const getMyAnalytics = async (req, res, next) => {
  try {
    const summary = await analyticsService.getAnalyticsSummary(req.user.id);
    return sendSuccess(res, summary, 200, "User analytics summary retrieved successfully");
  } catch (error) {
    next(error);
  }
};

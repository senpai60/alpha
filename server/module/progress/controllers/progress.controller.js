import { progressService } from "../services/progress.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const getProgress = async (req, res, next) => {
  try {
    let progress = await progressService.getProgressByUserId(req.user.id);
    if (!progress) {
      progress = await progressService.initializeProgress(req.user.id);
    }
    return sendSuccess(res, progress, 200, "Progress retrieved successfully");
  } catch (error) {
    next(error);
  }
};

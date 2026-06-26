import { userService } from "../services/user.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.user.id);
    return sendSuccess(res, user, 200, "Profile retrieved successfully");
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, avatar } = req.body;
    const updatedUser = await userService.updateProfile(req.user.id, { name, avatar });
    return sendSuccess(res, updatedUser, 200, "Profile updated successfully");
  } catch (error) {
    next(error);
  }
};

export const updatePreferences = async (req, res, next) => {
  try {
    const { communicationStyle, theme, learningGoals } = req.body;
    const updatedUser = await userService.updatePreferences(req.user.id, {
      communicationStyle,
      theme,
      learningGoals,
    });
    return sendSuccess(res, updatedUser, 200, "Preferences updated successfully");
  } catch (error) {
    next(error);
  }
};

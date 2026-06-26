import { authService } from "../services/auth.service.js";
import { sendTokenResponse } from "../../../common/utils/jwt.js";
import { sendSuccess } from "../../../common/utils/response.js";
import { UserDTO } from "../../user/index.js";

export const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    return sendTokenResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authService.login(email, password);
    return sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.cookie("token", "none", {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true,
    });
    return sendSuccess(res, null, 200, "User logged out successfully");
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    // req.user is set by authentication middleware
    const userDTO = UserDTO.fromUser(req.user);
    return sendSuccess(res, userDTO, 200, "Current user retrieved successfully");
  } catch (error) {
    next(error);
  }
};

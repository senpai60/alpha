import * as authService from "./auth.service.js";
import { sendTokenResponse } from "../../common/utils/jwt.js";

export const signUpController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await authService.findUser(email);

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const newUser = await authService.createNewUser({ name, email, password });

    return sendTokenResponse(newUser, 201, res);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    const user = await authService.findUser(email);

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    return sendTokenResponse(user, 200, res);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

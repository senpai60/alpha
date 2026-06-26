import { userService } from "../../user/index.js";
import { BadRequestError, UnauthorizedError } from "../../../common/errors/errors.js";

export class AuthService {
  async register(userData) {
    const { email } = userData;
    const existingUser = await userService.getUserByEmail(email);
    if (existingUser) {
      throw new BadRequestError("A user with this email already exists");
    }
    return await userService.createUser(userData);
  }

  async login(email, password) {
    const user = await userService.getUserByEmail(email, true);
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new UnauthorizedError("Invalid email or password");
    }

    return user;
  }
}

export const authService = new AuthService();

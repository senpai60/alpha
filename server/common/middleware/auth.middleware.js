import { verifyToken } from "../utils/jwt.js";
import { UnauthorizedError } from "../errors/errors.js";
import { userService } from "../../module/user/index.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    // Check header for Bearer token
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    } 
    // Check cookie
    else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      throw new UnauthorizedError("Not authorized to access this route");
    }

    // Verify token
    const decoded = verifyToken(token);
    if (!decoded || !decoded.id) {
      throw new UnauthorizedError("Not authorized to access this route, invalid token");
    }

    // Find user in database via UserService
    const user = await userService.getUserById(decoded.id);
    if (!user) {
      throw new UnauthorizedError("User matching this token no longer exists");
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

import jwt from "jsonwebtoken";
import { ENV_CONFIG } from "../config/env.config.js";

/**
 * Generate a JWT token for a given payload (e.g. user ID)
 * @param {object} payload 
 * @returns {string} token
 */
export const generateToken = (payload) => {
  return jwt.sign(payload, ENV_CONFIG.JWT_SECRET, {
    expiresIn: ENV_CONFIG.JWT_EXPIRES_IN,
  });
};

/**
 * Verify a JWT token
 * @param {string} token 
 * @returns {object|null} payload or null if invalid
 */
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, ENV_CONFIG.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

/**
 * Generate token and set it as an HTTP-only cookie, then send user response
 * @param {object} user 
 * @param {number} statusCode 
 * @param {object} res 
 */
export const sendTokenResponse = (user, statusCode, res) => {
  const token = generateToken({ id: user._id, email: user.email });

  // Cookie expiry calculation (matching the JWT expires, e.g. 7 days fallback)
  const days = parseInt(ENV_CONFIG.JWT_EXPIRES_IN) || 7;
  const cookieOptions = {
    expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  };

  // Format user for response (excluding password)
  const userResponse = {
    id: user._id,
    name: user.name,
    email: user.email,
  };

  res
    .status(statusCode)
    .cookie("token", token, cookieOptions)
    .json({
      success: true,
      message: statusCode === 201 ? "User created successfully" : "User logged in successfully",
      token,
      user: userResponse,
    });
};

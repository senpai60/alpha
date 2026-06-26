import { AppError } from "../errors/errors.js";

export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  let error = { ...err };
  error.message = err.message;
  error.stack = err.stack;

  // Log the error
  console.error(`[Error] [${req.method}] ${req.url} - ${err.message}`, err.stack);

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((el) => el.message).join(", ");
    error = new AppError(message, 400);
  }

  // Mongoose duplicate key error (code 11000)
  if (err.code === 11000) {
    const value = err.errmsg.match(/(["'])(\\?.)*?\1/)[0];
    const message = `Duplicate field value: ${value}. Please use another value!`;
    error = new AppError(message, 409);
  }

  // Mongoose CastError (e.g. invalid ObjectId format)
  if (err.name === "CastError") {
    const message = `Invalid ${err.path}: ${err.value}.`;
    error = new AppError(message, 400);
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    error = new AppError("Invalid token. Please log in again!", 401);
  }
  if (err.name === "TokenExpiredError") {
    error = new AppError("Your token has expired. Please log in again!", 401);
  }

  // Response formatting
  res.status(error.statusCode).json({
    success: false,
    status: error.status,
    message: error.message || "Something went wrong on the server",
    ...(process.env.NODE_ENV === "development" && { stack: error.stack }),
  });
};

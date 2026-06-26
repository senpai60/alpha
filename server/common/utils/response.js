/**
 * Standard API success response format helper
 * @param {object} res Express response object
 * @param {any} data Response payload
 * @param {number} statusCode HTTP status code (default 200)
 * @param {string} message Optional success message
 */
export const sendSuccess = (res, data, statusCode = 200, message = "Success") => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

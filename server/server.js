import { createServer } from "http";
import app from "./app.js";
import { connectDB } from "./common/database/database.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const server = createServer(app);
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`[Server] running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error(`[Process] Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

import mongoose from "mongoose";

export const connectDB = async () => {
  const dbUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/power_mentor";
  
  try {
    const conn = await mongoose.connect(dbUri);
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database] Connection Error: ${error.message}`);
    process.exit(1);
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("[Database] MongoDB connection disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error(`[Database] MongoDB error: ${err}`);
});

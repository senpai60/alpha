import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // Optional: if null, it tracks global system usage
    },
    date: {
      type: String, // Format: YYYY-MM-DD
      required: true,
    },
    chatsCount: {
      type: Number,
      default: 0,
    },
    tokensUsed: {
      type: Number,
      default: 0,
    },
    totalResponseTime: {
      type: Number,
      default: 0, // Cumulative response time in milliseconds
    },
    missionsCompleted: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient daily lookups per user
analyticsSchema.index({ userId: 1, date: 1 }, { unique: true });

export const Analytics = mongoose.model("Analytics", analyticsSchema);

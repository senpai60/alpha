import mongoose from "mongoose";

const missionStreakSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    currentStreak: {
      type: Number,
      default: 0,
    },
    maxStreak: {
      type: Number,
      default: 0,
    },
    lastCompletedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const MissionStreak = mongoose.model("MissionStreak", missionStreakSchema);

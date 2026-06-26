import mongoose from "mongoose";

const memorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    relationshipStatus: {
      type: String,
      default: "Unknown",
    },
    currentGoal: {
      type: String,
      default: "Unknown",
    },
    communicationStyle: {
      type: String,
      default: "Unknown",
    },
    learningProgress: {
      type: String,
      default: "Beginning",
    },
    confidenceScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 50,
    },
    preferences: {
      type: [String],
      default: [],
    },
    facts: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const Memory = mongoose.model("Memory", memorySchema);

import mongoose from "mongoose";

const progressHistorySchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now,
  },
  skillName: {
    type: String,
    required: true,
  },
  oldValue: {
    type: Number,
    required: true,
  },
  newValue: {
    type: Number,
    required: true,
  },
  reason: {
    type: String,
    default: "",
  },
});

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    skills: {
      confidence: { type: Number, default: 50, min: 0, max: 100 },
      communication: { type: Number, default: 50, min: 0, max: 100 },
      leadership: { type: Number, default: 50, min: 0, max: 100 },
      negotiation: { type: Number, default: 50, min: 0, max: 100 },
      emotionalIntelligence: { type: Number, default: 50, min: 0, max: 100 },
      relationshipSkills: { type: Number, default: 50, min: 0, max: 100 },
      decisionMaking: { type: Number, default: 50, min: 0, max: 100 },
    },
    history: {
      type: [progressHistorySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const Progress = mongoose.model("Progress", progressSchema);

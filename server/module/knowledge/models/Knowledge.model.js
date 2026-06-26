import mongoose from "mongoose";

const knowledgeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["communication", "leadership", "negotiation", "emotionalIntelligence", "relationshipSkills", "decisionMaking", "general"],
      default: "general",
    },
    tags: {
      type: [String],
      default: [],
    },
    summary: {
      type: String,
      required: [true, "Summary is required"],
    },
    examples: {
      type: [String],
      default: [],
    },
    warnings: {
      type: [String],
      default: [],
    },
    relatedPrinciples: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Knowledge" }],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const Knowledge = mongoose.model("Knowledge", knowledgeSchema);

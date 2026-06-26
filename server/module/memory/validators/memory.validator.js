import { z } from "zod";

export const updateMemorySchema = z.object({
  relationshipStatus: z.string().optional(),
  currentGoal: z.string().optional(),
  communicationStyle: z.string().optional(),
  learningProgress: z.string().optional(),
  confidenceScore: z.number().min(0).max(100).optional(),
  preferences: z.array(z.string()).optional(),
  facts: z.array(z.string()).optional(),
});

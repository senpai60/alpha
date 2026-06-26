import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  avatar: z.string().url("Avatar must be a valid URL").or(z.string().length(0)).optional(),
});

export const updatePreferencesSchema = z.object({
  communicationStyle: z.enum(["direct", "coaching", "supportive", "analytical", "assertive"]).optional(),
  theme: z.enum(["light", "dark"]).optional(),
  learningGoals: z.array(z.string()).optional(),
});

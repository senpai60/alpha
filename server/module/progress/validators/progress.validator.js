import { z } from "zod";

export const updateSkillSchema = z.object({
  skillName: z.enum([
    "confidence",
    "communication",
    "leadership",
    "negotiation",
    "emotionalIntelligence",
    "relationshipSkills",
    "decisionMaking",
  ]),
  newValue: z.number().min(0).max(100),
  reason: z.string().optional(),
});

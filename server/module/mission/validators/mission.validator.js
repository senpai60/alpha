import { z } from "zod";

export const createMissionSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  category: z.enum(["communication", "leadership", "negotiation", "emotionalIntelligence", "relationshipSkills", "decisionMaking"]),
});

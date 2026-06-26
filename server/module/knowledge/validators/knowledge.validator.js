import { z } from "zod";

export const createKnowledgeSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  category: z.enum(["communication", "leadership", "negotiation", "emotionalIntelligence", "relationshipSkills", "decisionMaking", "general"]),
  tags: z.array(z.string()).optional(),
  summary: z.string().min(10, "Summary must be at least 10 characters"),
  examples: z.array(z.string()).optional(),
  warnings: z.array(z.string()).optional(),
  relatedPrinciples: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/)).optional(),
});

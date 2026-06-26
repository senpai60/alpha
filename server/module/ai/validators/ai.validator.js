import { z } from "zod";

export const chatRequestSchema = z.object({
  message: z.string().min(1, "Message content cannot be empty"),
  conversationId: z.string().uuid().or(z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId format")).optional(),
});

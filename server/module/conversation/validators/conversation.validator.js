import { z } from "zod";

export const createConversationSchema = z.object({
  title: z.string().min(1, "Title cannot be empty").optional(),
});

export const addMessageSchema = z.object({
  sender: z.enum(["user", "ai"]),
  content: z.string().min(1, "Message content cannot be empty"),
});

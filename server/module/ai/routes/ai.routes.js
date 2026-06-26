import { Router } from "express";
import { handleChat } from "../controllers/ai.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

// Protect the chat endpoint
router.post("/chat", protect, handleChat);

export default router;

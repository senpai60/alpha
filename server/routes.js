import { Router } from "express";
import { authRouter } from "./module/auth/index.js";
import { userRouter } from "./module/user/index.js";
import { conversationRouter } from "./module/conversation/index.js";
import { aiRouter } from "./module/ai/index.js";
import { memoryRouter } from "./module/memory/index.js";
import { knowledgeRouter } from "./module/knowledge/index.js";
import { missionRouter } from "./module/mission/index.js";
import { progressRouter } from "./module/progress/index.js";
import { analyticsRouter } from "./module/analytics/index.js";

const router = Router();

// Mount modules
router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/conversation", conversationRouter);
router.use("/", aiRouter); // Mounts /chat directly as /api/chat
router.use("/memory", memoryRouter);
router.use("/knowledge", knowledgeRouter);
router.use("/missions", missionRouter);
router.use("/progress", progressRouter);
router.use("/analytics", analyticsRouter);

export default router;

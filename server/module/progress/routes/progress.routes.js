import { Router } from "express";
import { getProgress } from "../controllers/progress.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/", getProgress);

export default router;

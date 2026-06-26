import { Router } from "express";
import { getMyAnalytics } from "../controllers/analytics.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/", getMyAnalytics);

export default router;

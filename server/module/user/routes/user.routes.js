import { Router } from "express";
import { getProfile, updateProfile, updatePreferences } from "../controllers/user.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.put("/preferences", updatePreferences);

export default router;

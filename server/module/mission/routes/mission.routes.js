import { Router } from "express";
import { getMissions, generateMission, completeMission } from "../controllers/mission.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.route("/")
  .get(getMissions)
  .post(generateMission);

router.put("/:id", completeMission);

export default router;

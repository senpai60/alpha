import { Router } from "express";
import { getMemory, updateMemory } from "../controllers/memory.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.route("/")
  .get(getMemory)
  .put(updateMemory);

export default router;

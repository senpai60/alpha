import { Router } from "express";
import {
  getPrinciples,
  getPrinciple,
  createPrinciple,
  updatePrinciple,
  deletePrinciple,
} from "../controllers/knowledge.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

// Protect all knowledge endpoints
router.use(protect);

router.route("/")
  .get(getPrinciples)
  .post(createPrinciple);

router.route("/:id")
  .get(getPrinciple)
  .put(updatePrinciple)
  .delete(deletePrinciple);

export default router;

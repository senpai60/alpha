import { Router } from "express";
import {
  createConversation,
  getConversation,
  getConversationsList,
  deleteConversation,
} from "../controllers/conversation.controller.js";
import { protect } from "../../../common/middleware/auth.middleware.js";

const router = Router();

// Protect all conversation routes
router.use(protect);

router.route("/")
  .get(getConversationsList)
  .post(createConversation);

// Explicit route for history, alias of getConversationsList
router.get("/history", getConversationsList);

router.route("/:id")
  .get(getConversation)
  .delete(deleteConversation);

export default router;

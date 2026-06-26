import { conversationService } from "../services/conversation.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const createConversation = async (req, res, next) => {
  try {
    const { title } = req.body;
    const conversation = await conversationService.createConversation(req.user.id, title || "Coaching Session");
    return sendSuccess(res, conversation, 201, "Conversation created successfully");
  } catch (error) {
    next(error);
  }
};

export const getConversation = async (req, res, next) => {
  try {
    const conversation = await conversationService.getConversationById(req.params.id);
    return sendSuccess(res, conversation, 200, "Conversation retrieved successfully");
  } catch (error) {
    next(error);
  }
};

export const getConversationsList = async (req, res, next) => {
  try {
    const { q } = req.query;
    let list;
    if (q) {
      list = await conversationService.searchConversations(req.user.id, q);
    } else {
      list = await conversationService.getUserConversations(req.user.id);
    }
    return sendSuccess(res, list, 200, "Conversations retrieved successfully");
  } catch (error) {
    next(error);
  }
};

export const deleteConversation = async (req, res, next) => {
  try {
    await conversationService.deleteConversation(req.params.id);
    return sendSuccess(res, null, 200, "Conversation deleted successfully");
  } catch (error) {
    next(error);
  }
};

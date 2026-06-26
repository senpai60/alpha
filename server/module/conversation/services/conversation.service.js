import { conversationRepository } from "../repositories/conversation.repository.js";
import { NotFoundError } from "../../../common/errors/errors.js";

export class ConversationService {
  async createConversation(userId, title) {
    return await conversationRepository.create(userId, title);
  }

  async getConversationById(id) {
    const convo = await conversationRepository.findById(id);
    if (!convo) {
      throw new NotFoundError("Conversation not found");
    }
    return convo;
  }

  async getUserConversations(userId) {
    return await conversationRepository.findByUserId(userId);
  }

  async addMessage(id, messageData) {
    const convo = await conversationRepository.addMessage(id, messageData);
    if (!convo) {
      throw new NotFoundError("Conversation not found");
    }

    // Trigger summary generation in background if we have at least 6 messages and summary is empty
    if (convo.messages.length >= 6 && !convo.summary) {
      this.generateAndSaveSummary(id).catch((err) =>
        console.error(`[Conversation Service] Failed to auto-generate summary for ${id}:`, err.message)
      );
    }

    return convo;
  }

  async deleteConversation(id) {
    const deleted = await conversationRepository.delete(id);
    if (!deleted) {
      throw new NotFoundError("Conversation not found");
    }
    return deleted;
  }

  async getRecentMessages(id, limit = 10) {
    const convo = await this.getConversationById(id);
    return convo.messages.slice(-limit);
  }

  async searchConversations(userId, query) {
    return await conversationRepository.search(userId, query);
  }

  async generateAndSaveSummary(id) {
    const convo = await conversationRepository.findById(id);
    if (!convo || convo.messages.length === 0) return null;

    // Resolve circular dependency dynamically
    const { aiService } = await import("../../ai/index.js");
    
    const summary = await aiService.generateSummary(convo.messages);
    
    // Also generate a short title based on summary
    let shortTitle = convo.title;
    try {
      const titlePrompt = `Based on this summary of a coaching session, create a short catchy title (under 5 words). Return ONLY the title text.
Summary: ${summary}`;
      shortTitle = await aiService.generateReply(titlePrompt);
      shortTitle = shortTitle.replace(/["']/g, "").trim();
    } catch (e) {
      console.error("[Conversation Service] Failed to generate catchy title:", e.message);
    }

    return await conversationRepository.update(id, {
      summary,
      title: shortTitle,
    });
  }
}

export const conversationService = new ConversationService();

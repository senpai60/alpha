import { aiService } from "../services/ai.service.js";
import { PromptBuilder } from "../prompts/PromptBuilder.js";
import { conversationService } from "../../conversation/index.js";
import { memoryService } from "../../memory/index.js";
import { knowledgeService } from "../../knowledge/index.js";
import { missionService } from "../../mission/index.js";
import { userService } from "../../user/index.js";
import { sendSuccess } from "../../../common/utils/response.js";
import { BadRequestError } from "../../../common/errors/errors.js";

export const handleChat = async (req, res, next) => {
  try {
    const { message } = req.body;
    let { conversationId } = req.body;

    if (!message) {
      throw new BadRequestError("Message content is required");
    }

    const userId = req.user.id;

    // 1. Create a conversation if not provided
    let conversation;
    if (!conversationId) {
      conversation = await conversationService.createConversation(userId, "Coaching Session");
      conversationId = conversation._id || conversation.id;
    } else {
      conversation = await conversationService.getConversationById(conversationId);
      if (!conversation) {
        throw new BadRequestError("Conversation not found");
      }
    }

    // 2. Save User Message
    await conversationService.addMessage(conversationId, {
      sender: "user",
      content: message,
    });

    // Increment user chats count statistic
    await userService.incrementChats(userId).catch(err => 
      console.error("[Chat Controller] Error incrementing user chats count:", err.message)
    );

    // 3. Load User Memory
    let memory = await memoryService.getMemoryByUserId(userId);
    if (!memory) {
      memory = await memoryService.initializeMemory(userId);
    }

    // 4. Load Recent Conversation
    const recentMessages = await conversationService.getRecentMessages(conversationId, 6);

    // 5. Load Knowledge
    // Fetch a subset of principles relevant to the message keywords
    const knowledgePrinciples = await knowledgeService.searchPrinciplesByText(message);

    // 6. Build Prompt
    const prompt = new PromptBuilder()
      .setMemory(memory)
      .setHistory(recentMessages)
      .setKnowledge(knowledgePrinciples)
      .setCurrentMessage(message)
      .build();

    // 7. Call Gemini
    const aiReply = await aiService.generateReply(prompt, userId);

    // 8. Save AI Response
    await conversationService.addMessage(conversationId, {
      sender: "ai",
      content: aiReply,
    });

    // 9. Extract Memory & Update Memory asynchronously in the background
    // To ensure fast response times, we perform memory updates asynchronously
    (async () => {
      try {
        const fullConversationText = [...recentMessages, { sender: "user", content: message }, { sender: "ai", content: aiReply }]
          .map(m => `${m.sender === "user" ? "User" : "AI Coach"}: ${m.content}`)
          .join("\n");
        
        const extractedFacts = await aiService.extractMemory(fullConversationText, userId);
        if (extractedFacts && Object.keys(extractedFacts).length > 0) {
          await memoryService.updateMemory(userId, extractedFacts);
        }
      } catch (err) {
        console.error("[Chat Controller] Background memory update failed:", err.message);
      }
    })();

    // 10. Generate Mission (if needed - e.g. check if they already have an active daily mission)
    (async () => {
      try {
        const activeMission = await missionService.getTodayActiveMission(userId);
        if (!activeMission) {
          const recentText = recentMessages.slice(-2).map(m => m.content).join(" ");
          const missionData = await aiService.generateMission(req.user, recentText + " " + message, userId);
          await missionService.createMissionForUser(userId, missionData);
          console.log(`[Chat Controller] Auto-generated daily mission for user ${userId}`);
        }
      } catch (err) {
        console.error("[Chat Controller] Background mission check/generation failed:", err.message);
      }
    })();

    // 11. Return AI Response
    return sendSuccess(
      res,
      {
        response: aiReply,
        conversationId: conversationId,
      },
      200,
      "Reply generated successfully"
    );
  } catch (error) {
    next(error);
  }
};

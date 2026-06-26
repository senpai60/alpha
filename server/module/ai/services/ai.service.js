import { GoogleGenAI } from "@google/genai";
import { ENV_CONFIG } from "../../../common/config/env.config.js";
import { analyticsService } from "../../analytics/index.js";

const aiClient = new GoogleGenAI({ apiKey: ENV_CONFIG.GEMINI_API_KEY });
const DEFAULT_MODEL = "gemini-2.5-flash";

export class AIService {
  /**
   * Helper to execute Gemini requests and log token/time analytics
   */
  async executeGeminiCall(model, contents, isJson = false, systemInstruction = "", userId = null) {
    const startTime = Date.now();
    try {
      const options = {
        model: model || DEFAULT_MODEL,
        contents: contents,
      };

      if (isJson || systemInstruction) {
        options.config = {};
        if (isJson) {
          options.config.responseMimeType = "application/json";
        }
        if (systemInstruction) {
          options.config.systemInstruction = systemInstruction;
        }
      }

      const response = await aiClient.models.generateContent(options);
      const responseTime = Date.now() - startTime;
      
      // Extract usage metadata from response if available
      const inputTokens = response.usageMetadata?.promptTokenCount || 0;
      const outputTokens = response.usageMetadata?.candidatesTokenCount || 0;
      const totalTokens = response.usageMetadata?.totalTokenCount || 0;

      // Log to analytics in the background (fire and forget to avoid slowing down API response)
      analyticsService.logUsage({
        userId,
        tokensUsed: totalTokens,
        responseTime: responseTime,
      }).catch(err => console.error("[AI Service] Failed to log analytics:", err.message));

      return {
        text: response.text,
        inputTokens,
        outputTokens,
        responseTime,
      };
    } catch (error) {
      console.error("[AI Service] Gemini API error:", error);
      throw error;
    }
  }

  async generateReply(prompt, userId = null) {
    const result = await this.executeGeminiCall(DEFAULT_MODEL, prompt, false, "", userId);
    return result.text;
  }

  async generateSummary(messages, userId = null) {
    const conversationText = messages
      .map((msg) => `${msg.sender === "user" ? "User" : "AI Coach"}: ${msg.content}`)
      .join("\n");

    const prompt = `Summarize the following conversation between a user and their AI coach. Focus on the user's goals, progress, challenges faced, and coach's recommendations. Keep it concise (under 4 sentences).\n\nCONVERSATION:\n${conversationText}`;
    
    const result = await this.executeGeminiCall(DEFAULT_MODEL, prompt, false, "", userId);
    return result.text;
  }

  async extractMemory(conversationHistoryText, userId = null) {
    const prompt = `Analyze the following conversation history and extract structured user facts. Return ONLY a JSON object with the following fields:
- relationshipStatus (string, e.g., 'Single', 'Married', 'In a relationship', or 'Unknown')
- currentGoal (string, e.g., 'Learn to say no', 'Improve public speaking', or 'Unknown')
- communicationStyle (string, one of: 'direct', 'coaching', 'supportive', 'analytical', 'assertive', or 'Unknown')
- learningProgress (string summarizing their course of learning)
- confidenceScore (number between 0 and 100, estimate based on their input, or 50 if unknown)
- preferences (array of strings representing things they like or dislike in coaching, or empty array)
- facts (array of strings representing other key concrete facts about them, e.g. jobs, hobbies, challenges)

CONVERSATION:
${conversationHistoryText}`;

    const result = await this.executeGeminiCall(DEFAULT_MODEL, prompt, true, "", userId);
    
    try {
      // Clean potential JSON markdown wrapper code blocks if LLM outputs it anyway
      let cleanText = result.text.trim();
      if (cleanText.startsWith("```json")) {
        cleanText = cleanText.substring(7, cleanText.length - 3).trim();
      } else if (cleanText.startsWith("```")) {
        cleanText = cleanText.substring(3, cleanText.length - 3).trim();
      }
      return JSON.parse(cleanText);
    } catch (e) {
      console.error("[AI Service] Failed to parse JSON memory extraction output:", result.text);
      // Fallback
      return {};
    }
  }

  async generateMission(userProfile, recentHistoryText, userId = null) {
    const prompt = `Based on the user's profile and recent coaching conversation, generate a practical daily "micro-mission" to help them practice social intelligence in the real world.
Return ONLY a JSON object with the following fields:
- title (string: short, catchy title, e.g., 'The Active Listener')
- description (string: clear, actionable prompt of what they must do today)
- category (string: one of 'communication', 'leadership', 'negotiation', 'emotionalIntelligence', 'relationshipSkills', 'decisionMaking')

USER PROFILE PREFERENCES:
- Communication Style: ${userProfile.preferences?.communicationStyle || "coaching"}
- Learning Goals: ${userProfile.preferences?.learningGoals?.join(", ") || "social intelligence"}

RECENT CONVERSATION CONTEXT:
${recentHistoryText}`;

    const result = await this.executeGeminiCall(DEFAULT_MODEL, prompt, true, "", userId);

    try {
      let cleanText = result.text.trim();
      if (cleanText.startsWith("```json")) {
        cleanText = cleanText.substring(7, cleanText.length - 3).trim();
      } else if (cleanText.startsWith("```")) {
        cleanText = cleanText.substring(3, cleanText.length - 3).trim();
      }
      return JSON.parse(cleanText);
    } catch (e) {
      console.error("[AI Service] Failed to parse JSON mission generation output:", result.text);
      return {
        title: "Active Practice",
        description: "Engage in a 5-minute active listening session with a colleague or friend today.",
        category: "communication",
      };
    }
  }
}

export const aiService = new AIService();

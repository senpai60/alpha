export class PromptBuilder {
  constructor() {
    this.memory = null;
    this.history = [];
    this.knowledge = [];
    this.currentMessage = "";
  }

  setMemory(memory) {
    this.memory = memory;
    return this;
  }

  setHistory(history) {
    this.history = history;
    return this;
  }

  setKnowledge(knowledge) {
    this.knowledge = knowledge;
    return this;
  }

  setCurrentMessage(message) {
    this.currentMessage = message;
    return this;
  }

  build() {
    let prompt = `You are Power Mentor AI, an elite educational coach specializing in social intelligence, leadership, and communication. Your goal is to guide the user to improve their social intelligence through dynamic conversation and micro-lessons.\n\n`;

    if (this.memory) {
      prompt += `### USER BACKGROUND & MEMORIES\n`;
      prompt += `- Communication Style: ${this.memory.communicationStyle || "coaching"}\n`;
      prompt += `- Current Goal: ${this.memory.currentGoal || "Improve social dynamics"}\n`;
      prompt += `- Relationship Status: ${this.memory.relationshipStatus || "Unknown"}\n`;
      prompt += `- Learning Progress: ${this.memory.learningProgress || "Beginning"}\n`;
      prompt += `- Confidence Score: ${this.memory.confidenceScore || 50}/100\n`;
      if (this.memory.preferences && this.memory.preferences.length > 0) {
        prompt += `- Preferences: ${this.memory.preferences.join(", ")}\n`;
      }
      if (this.memory.facts && this.memory.facts.length > 0) {
        prompt += `\nAdditional Facts Known:\n`;
        this.memory.facts.forEach(fact => {
          prompt += `- ${fact}\n`;
        });
      }
      prompt += `\n`;
    }

    if (this.knowledge && this.knowledge.length > 0) {
      prompt += `### APPLICABLE EDUCATIONAL PRINCIPLES\n`;
      this.knowledge.forEach(principle => {
        prompt += `- **${principle.title}** (${principle.category}): ${principle.summary}\n`;
        if (principle.examples && principle.examples.length > 0) {
          prompt += `  * Examples: ${principle.examples.join(" | ")}\n`;
        }
        if (principle.warnings && principle.warnings.length > 0) {
          prompt += `  * Warning: ${principle.warnings.join(" | ")}\n`;
        }
      });
      prompt += `\n`;
    }

    if (this.history && this.history.length > 0) {
      prompt += `### CONVERSATION HISTORY\n`;
      this.history.forEach(msg => {
        const roleName = msg.sender === "user" ? "User" : "AI Coach";
        prompt += `${roleName}: ${msg.content}\n`;
      });
      prompt += `\n`;
    }

    prompt += `### CURRENT MESSAGE\nUser: ${this.currentMessage}\n\n`;
    prompt += `AI Coach: Please generate a response. Be conversational, highly engaging, empathetic yet challenging, and keep your reply under 3-4 sentences unless explaining a concept. Pose a reflective follow-up question.`;

    return prompt;
  }
}

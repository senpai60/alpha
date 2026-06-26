import { Conversation } from "../models/Conversation.model.js";

export class ConversationRepository {
  async create(userId, title) {
    return await Conversation.create({ userId, title });
  }

  async findById(id) {
    return await Conversation.findById(id);
  }

  async findByUserId(userId) {
    // Return summary details, omitting messages array for listing efficiency
    return await Conversation.find({ userId })
      .select("-messages")
      .sort({ updatedAt: -1 });
  }

  async addMessage(id, messageData) {
    return await Conversation.findByIdAndUpdate(
      id,
      { 
        $push: { messages: messageData },
        $set: { updatedAt: new Date() }
      },
      { new: true }
    );
  }

  async delete(id) {
    return await Conversation.findByIdAndDelete(id);
  }

  async update(id, updateData) {
    return await Conversation.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );
  }

  async search(userId, keyword) {
    return await Conversation.find({
      userId,
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { "messages.content": { $regex: keyword, $options: "i" } }
      ]
    }).select("-messages");
  }
}

export const conversationRepository = new ConversationRepository();

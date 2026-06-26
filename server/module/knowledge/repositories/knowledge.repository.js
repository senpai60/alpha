import { Knowledge } from "../models/Knowledge.model.js";

export class KnowledgeRepository {
  async findAll() {
    return await Knowledge.find().populate("relatedPrinciples");
  }

  async findById(id) {
    return await Knowledge.findById(id).populate("relatedPrinciples");
  }

  async create(data) {
    return await Knowledge.create(data);
  }

  async update(id, data) {
    return await Knowledge.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true });
  }

  async delete(id) {
    return await Knowledge.findByIdAndDelete(id);
  }

  async searchKeywords(words) {
    const regexes = words.map(word => new RegExp(word, "i"));
    return await Knowledge.find({
      $or: [
        { category: { $in: regexes } },
        { tags: { $in: regexes } },
        { title: { $in: regexes } },
        { summary: { $in: regexes } }
      ]
    }).limit(3);
  }

  async getFallbackPrinciples() {
    return await Knowledge.find().limit(2);
  }
}

export const knowledgeRepository = new KnowledgeRepository();

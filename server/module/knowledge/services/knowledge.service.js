import { knowledgeRepository } from "../repositories/knowledge.repository.js";
import { NotFoundError } from "../../../common/errors/errors.js";

export class KnowledgeService {
  async getAllPrinciples() {
    return await knowledgeRepository.findAll();
  }

  async getPrincipleById(id) {
    const principle = await knowledgeRepository.findById(id);
    if (!principle) {
      throw new NotFoundError("Knowledge principle not found");
    }
    return principle;
  }

  async createPrinciple(data) {
    return await knowledgeRepository.create(data);
  }

  async updatePrinciple(id, data) {
    const updated = await knowledgeRepository.update(id, data);
    if (!updated) {
      throw new NotFoundError("Knowledge principle not found");
    }
    return updated;
  }

  async deletePrinciple(id) {
    const deleted = await knowledgeRepository.delete(id);
    if (!deleted) {
      throw new NotFoundError("Knowledge principle not found");
    }
    return deleted;
  }

  async searchPrinciplesByText(text) {
    if (!text) {
      return await knowledgeRepository.getFallbackPrinciples();
    }
    
    // Tokenize text and get meaningful words (length > 3)
    const words = text
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3);

    if (words.length === 0) {
      return await knowledgeRepository.getFallbackPrinciples();
    }

    const matches = await knowledgeRepository.searchKeywords(words);
    
    // Fall back to general principles if no specific tags matched
    if (matches.length === 0) {
      return await knowledgeRepository.getFallbackPrinciples();
    }
    
    return matches;
  }
}

export const knowledgeService = new KnowledgeService();

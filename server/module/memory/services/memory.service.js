import { memoryRepository } from "../repositories/memory.repository.js";
import { NotFoundError } from "../../../common/errors/errors.js";

export class MemoryService {
  async getMemoryByUserId(userId) {
    return await memoryRepository.findByUserId(userId);
  }

  async initializeMemory(userId) {
    return await memoryRepository.create({ userId });
  }

  async updateMemory(userId, updates) {
    const existing = await this.getMemoryByUserId(userId);
    
    if (!existing) {
      return await memoryRepository.create({ userId, ...updates });
    }

    const updatePayload = { ...updates };

    // Merge preferences and facts uniquely if they are provided
    if (updates.preferences && Array.isArray(updates.preferences)) {
      const mergedPrefs = Array.from(
        new Set([...(existing.preferences || []), ...updates.preferences])
      );
      updatePayload.preferences = mergedPrefs;
    }

    if (updates.facts && Array.isArray(updates.facts)) {
      const mergedFacts = Array.from(
        new Set([...(existing.facts || []), ...updates.facts])
      );
      updatePayload.facts = mergedFacts;
    }

    return await memoryRepository.update(userId, updatePayload);
  }
}

export const memoryService = new MemoryService();

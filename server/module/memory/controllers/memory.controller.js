import { memoryService } from "../services/memory.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const getMemory = async (req, res, next) => {
  try {
    let memory = await memoryService.getMemoryByUserId(req.user.id);
    if (!memory) {
      memory = await memoryService.initializeMemory(req.user.id);
    }
    return sendSuccess(res, memory, 200, "Memory retrieved successfully");
  } catch (error) {
    next(error);
  }
};

export const updateMemory = async (req, res, next) => {
  try {
    const updated = await memoryService.updateMemory(req.user.id, req.body);
    return sendSuccess(res, updated, 200, "Memory updated successfully");
  } catch (error) {
    next(error);
  }
};

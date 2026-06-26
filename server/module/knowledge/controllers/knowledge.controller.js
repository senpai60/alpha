import { knowledgeService } from "../services/knowledge.service.js";
import { sendSuccess } from "../../../common/utils/response.js";

export const getPrinciples = async (req, res, next) => {
  try {
    const principles = await knowledgeService.getAllPrinciples();
    return sendSuccess(res, principles, 200, "Principles retrieved successfully");
  } catch (error) {
    next(error);
  }
};

export const getPrinciple = async (req, res, next) => {
  try {
    const principle = await knowledgeService.getPrincipleById(req.params.id);
    return sendSuccess(res, principle, 200, "Principle retrieved successfully");
  } catch (error) {
    next(error);
  }
};

export const createPrinciple = async (req, res, next) => {
  try {
    const principle = await knowledgeService.createPrinciple(req.body);
    return sendSuccess(res, principle, 201, "Principle created successfully");
  } catch (error) {
    next(error);
  }
};

export const updatePrinciple = async (req, res, next) => {
  try {
    const principle = await knowledgeService.updatePrinciple(req.params.id, req.body);
    return sendSuccess(res, principle, 200, "Principle updated successfully");
  } catch (error) {
    next(error);
  }
};

export const deletePrinciple = async (req, res, next) => {
  try {
    await knowledgeService.deletePrinciple(req.params.id);
    return sendSuccess(res, null, 200, "Principle deleted successfully");
  } catch (error) {
    next(error);
  }
};

import { progressRepository } from "../repositories/progress.repository.js";
import { NotFoundError, BadRequestError } from "../../../common/errors/errors.js";

const VALID_SKILLS = [
  "confidence",
  "communication",
  "leadership",
  "negotiation",
  "emotionalIntelligence",
  "relationshipSkills",
  "decisionMaking",
];

export class ProgressService {
  async getProgressByUserId(userId) {
    return await progressRepository.findByUserId(userId);
  }

  async initializeProgress(userId) {
    return await progressRepository.create({ userId });
  }

  async updateSkillScore(userId, skillName, newValue, reason = "") {
    if (!VALID_SKILLS.includes(skillName)) {
      throw new BadRequestError(`Invalid skill name: ${skillName}`);
    }

    if (newValue < 0 || newValue > 100) {
      throw new BadRequestError("Skill score must be between 0 and 100");
    }

    let progress = await this.getProgressByUserId(userId);
    if (!progress) {
      progress = await this.initializeProgress(userId);
    }

    const oldValue = progress.skills[skillName];
    
    // If score hasn't changed, return early
    if (oldValue === newValue) return progress;

    const skillsUpdate = {
      ...progress.skills,
      [skillName]: newValue,
    };

    // Update skills field
    progress = await progressRepository.update(userId, { skills: skillsUpdate });

    // Record in history log
    await progressRepository.recordHistory(userId, {
      skillName,
      oldValue,
      newValue,
      reason,
    });

    return progress;
  }
}

export const progressService = new ProgressService();

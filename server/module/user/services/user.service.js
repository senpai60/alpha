import { userRepository } from "../repositories/user.repository.js";
import { NotFoundError } from "../../../common/errors/errors.js";

export class UserService {
  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError("User not found");
    }
    return user;
  }

  async getUserByEmail(email, selectPassword = false) {
    return await userRepository.findByEmail(email, selectPassword);
  }

  async createUser(userData) {
    return await userRepository.create(userData);
  }

  async updateProfile(id, profileData) {
    const { name, avatar } = profileData;
    const updatePayload = {};
    if (name !== undefined) updatePayload.name = name;
    if (avatar !== undefined) updatePayload.avatar = avatar;

    const user = await userRepository.update(id, updatePayload);
    if (!user) {
      throw new NotFoundError("User not found");
    }
    return user;
  }

  async updatePreferences(id, preferences) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError("User not found");
    }

    const updatedPrefs = {
      ...user.preferences.toObject(),
      ...preferences,
    };

    return await userRepository.update(id, { preferences: updatedPrefs });
  }

  async incrementMissions(id) {
    return await userRepository.incrementStats(id, "completedMissions", 1);
  }

  async incrementChats(id) {
    return await userRepository.incrementStats(id, "chatsCount", 1);
  }
}

export const userService = new UserService();

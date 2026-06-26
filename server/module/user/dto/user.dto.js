export class UserDTO {
  constructor(user) {
    this.id = user._id || user.id;
    this.name = user.name;
    this.email = user.email;
    this.avatar = user.avatar || "";
    this.preferences = {
      communicationStyle: user.preferences?.communicationStyle || "coaching",
      theme: user.preferences?.theme || "dark",
      learningGoals: user.preferences?.learningGoals || [],
    };
    this.learningStats = {
      completedMissions: user.learningStats?.completedMissions || 0,
      chatsCount: user.learningStats?.chatsCount || 0,
      streakDays: user.learningStats?.streakDays || 0,
    };
    this.createdAt = user.createdAt;
  }

  static fromUser(user) {
    if (!user) return null;
    return new UserDTO(user);
  }

  static fromUsersList(users) {
    if (!users) return [];
    return users.map(user => new UserDTO(user));
  }
}

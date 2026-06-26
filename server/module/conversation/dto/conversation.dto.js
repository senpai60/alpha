export class ConversationDTO {
  constructor(convo) {
    this.id = convo._id || convo.id;
    this.title = convo.title;
    this.summary = convo.summary || "";
    this.messages = convo.messages || [];
    this.createdAt = convo.createdAt;
    this.updatedAt = convo.updatedAt;
  }

  static fromConvo(convo) {
    if (!convo) return null;
    return new ConversationDTO(convo);
  }

  static fromConvosList(convos) {
    if (!convos) return [];
    return convos.map(c => new ConversationDTO(c));
  }
}

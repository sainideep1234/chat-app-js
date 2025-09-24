export class Message {
  static chatMessage(userId,userName, message) {
    return {
      type: "chat",
      payload: {
        userId,
        userName,
        message,
      },
    };
  }

  static joinedMessage(userId, roomId, userName, message) {
    return {
      type: "joined",
      payload: {
        userId,
        roomId,
        userName,
        message,
      },
    };
  }

  static createMessage(userId, roomId, userName, message) {
    return {
      type: "created",
      payload: {
        userId,
        roomId,
        userName,
        message,
      },
    };
  }

  static errorMessage(message) {
    return {
      type: "error",
      payload: {
        message,
      },
    };
  }
}

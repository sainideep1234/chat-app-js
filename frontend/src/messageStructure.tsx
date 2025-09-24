class Message {
  static chatMessage(message: string, roomId: string, userId: string) {
    return {
      type: "chat",
      payload: {
        message,
        roomId,
        userId,
      },
    };
  }

  static joinMessage(userName: string, roomId: string) {
    return {
      type: "join",
      payload: {
        userName,
        roomId,
      },
    };
  }
}

export default Message;

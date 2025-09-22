export function joinRoom(ws, pData) {
  // validation check
  if (
    !pData.type ||
    !pData.payload ||
    typeof pData.payload !== "object" ||
    !pData.payload.userName ||
    !pData.payload.roomId
  ) {
    ws.send(
      JSON.stringify({
        type: "error",
        payload: { message: "Provide all the fields" },
      })
    );
    return;
  }

  const isAlreadyExisted = arr.find((item) => item.socket === ws);
  if (isAlreadyExisted) {
    ws.send(
      JSON.stringify({
        type: "error",
        payload: { message: "You are already present" },
      })
    );
    return;
  }

  const uuid = crypto.randomUUID();
  const userId = `${pData.payload.roomId}-${uuid}`;

  arr.push({
    socket: ws,
    roomId: pData.payload.roomId,
    userId,
    userName: `${pData.payload.userName}`,
  });

  // Send joined confirmation to the current user
  ws.send(
    JSON.stringify({
      type: "joined",
      payload: {
        message: `${pData.payload.userName} logged in.`,
        roomId: pData.payload.roomId,
        userId,
      },
    })
  );

  // Broadcast join event to all in same room
  const arrayOfSameRoom = arr.filter((e) => e.roomId === pData.payload.roomId);
  console.log(arrayOfSameRoom);

  arrayOfSameRoom.forEach((item) => {
    item.socket.send(
      JSON.stringify({
        type: "join",
        payload: {
          message: `${item.userName} user logged in.`,
          roomId: item.roomId,
          userId,
        },
      })
    );
  });
}

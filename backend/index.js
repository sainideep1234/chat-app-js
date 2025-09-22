import { WebSocketServer } from "ws";
import randomstring from "randomstring";

const PORT = process.env.PORT || 8080;

let arr = [];

const wss = new WebSocketServer({ port: Number(PORT) }, () => {
  console.log(`server is running on port ${PORT}`);
});

wss.on("connection", (ws) => {
  ws.on("error", console.error);

  ws.on("message", function message(data) {
    let pData;
    try {
      pData = JSON.parse(data);
    } catch (err) {
      console.log("error in line no 21", err);

      ws.send(
        JSON.stringify({
          type: "error",
          payload: { message: "Invalid JSON format" },
        })
      );
      return;
    }

    if (pData.type === "join") {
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

      const uuid = randomstring.generate(6);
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
      // const arrayOfSameRoom = arr.filter(
      //   (e) => e.roomId === pData.payload.roomId
      // );
      // console.log(arrayOfSameRoom);

      // arrayOfSameRoom.forEach((item) => {
      //   item.socket.send(
      //     JSON.stringify({
      //       type: "join",
      //       payload: {
      //         message: `${item.userName} user logged in.`,
      //         roomId: item.roomId,
      //         userId,
      //       },
      //     })
      //   );
      // });
    }

    if (pData.type === "chat") {
      if (!pData.type || !pData.payload || !pData.payload.message) {
        ws.send(
          JSON.stringify({
            type: "error",
            payload: { message: "Provide all the fields" },
          })
        );
        return;
      }

      const msgBroadcast = pData.payload.message;
      const userInAnyRoom = arr.find((item) => item.socket === ws);

      if (!userInAnyRoom) {
        ws.send(
          JSON.stringify({
            type: "error",
            payload: { message: "You have no access to any room" },
          })
        );
        return;
      }

      const roomIdOfUser = userInAnyRoom.roomId;
      const userId = userInAnyRoom.userId;

      const arrayOfUserOfSameRoom = arr.filter(
        (item) => item.roomId === roomIdOfUser
      );

      arrayOfUserOfSameRoom.forEach((item) => {
        item.socket.send(
          JSON.stringify({
            type: "chat",
            payload: {
              message: msgBroadcast,
              userName: userInAnyRoom.userName,
              userId,
            },
          })
        );
      });
    }
  });

  ws.on("close", () => {
    arr = arr.filter((item) => item.socket !== ws);
    console.log("User disconnected. Cleaned up socket.");
  });
});

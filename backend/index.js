import { WebSocketServer } from "ws";
import crypto from "node:crypto";

const PORT = process.env.PORT || 8080;

let arr = [];

const wss = new WebSocketServer({ port: Number(PORT) }, () => {
  console.log(`server is runnong on port ${PORT}`);
});

try {
  wss.on("connection", (ws) => {
    ws.on("error", console.error);

    ws.on("message", function message(data) {
      const pData = JSON.parse(data);
      console.log(pData)

      if (pData.type === "join") {
        if (!pData.type || !pData.payload.userName || !pData.payload.roomId) {
          ws.send(
            JSON.stringify({
              type: "error",
              payload: { message: "Provide all the field" },
            })
          );
          return;
        }
        const isAlreadyExisted = arr.find((item) => item.socket === ws);
        if (isAlreadyExisted) {
          ws.send(
            JSON.stringify({
              type: "error",
              payload: { message: "You already present" },
            })
          );
          return;
        }

        const uuid = crypto.randomUUID();

        arr.push({
          socket: ws,
          roomId: pData.payload.roomId,
          userId: `${pData.payload.roomId}-${uuid}`,
          userName: `${pData.payload.userName}`,
        });

        const arrayOfSameRoom = arr.filter(
          (e) => e.roomId === pData.payload.roomId
        );
        console.log(arrayOfSameRoom);

        arrayOfSameRoom.forEach((item) => {
          item.socket.send(
            JSON.stringify({
              type: "join",
              payload: {
                message: ` ${item.userName} user Logged in. `,
                roomId: item.roomId,
              },
            })
          );
        });
      }

      if (pData.type === "chat") {
        if (!pData.type || !pData.payload.message) {
          ws.send(
            JSON.stringify({
              type: "error",
              payload: { message: "Provide all the field" },
            })
          );
          return;
        }
        const msgBroadcast = pData.payload.message;
        const userInAnyRoom = arr.find((item) => item.socket === ws);
        // console.log("user", userInAnyRoom);

        if (!userInAnyRoom) {
          ws.send(
            JSON.stringify({
              type: "error",
              payload: { message: "You have no access to room" },
            })
          );
          return;
        }
        const roomIdOfUser = userInAnyRoom.roomId;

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
              },
            })
          );
        });
      }
    });
  });
} catch (error) {
  console.log("error in ws", error);
}

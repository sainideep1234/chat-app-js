import { WebSocketServer } from "ws";
import randomstring from "randomstring";
import { Message } from "./messageStructure.js";

const PORT = process.env.PORT || 8080;

let arr = [];

const wss = new WebSocketServer({ port: Number(PORT) }, () => {
  console.log(`server is running on port ${PORT}`);
});

wss.on("connection", (ws) => {
  console.log("New client connected");

  ws.on("error", console.error);

  try {
    ws.on("message", function message(data) {
      let pData;
      try {
        pData = JSON.parse(data);
      } catch (err) {
        ws.send(
          JSON.stringify({
            type: "error",
            payload: { message: "Not able to parse" },
          })
        );
        return;
      }

      if (pData.type === "create") {
        // validation
        if (
          !pData.type ||
          !pData.payload ||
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

        // create a room
        const { userName, roomId } = pData.payload;
        const uuid = randomstring.generate(6);
        const userId = `${pData.payload.roomId}-${uuid}`;
        arr.push({
          socket: ws,
          userName: userName,
          userId: userId,
          roomId: roomId,
        });

        ws.send(
          JSON.stringify(
            Message.createMessage(
              userId,
              roomId,
              userName,
              "Created rooom Succefully"
            )
          )
        );
      }

      if (pData.type === "join") {
        // validation check
        if (
          !pData.type ||
          !pData.payload ||
          !pData.payload.userName ||
          !pData.payload.roomId
        ) {
          ws.send(
            JSON.stringify(Message.errorMessage("Please provide all fields "))
          );
          return;
        }

        const isAlreadyExisted = arr.find((item) => item.socket === ws);
        if (isAlreadyExisted) {
          ws.send(
            JSON.stringify(
              Message.errorMessage(
                `User alreday in the ${isAlreadyExisted.roomId}`
              )
            )
          );
          return;
        }

        const uuid = randomstring.generate(6);
        const userId = `${pData.payload.roomId}-${uuid}`;

        const { roomId, userName } = pData.payload;

        arr.push({
          socket: ws,
          roomId,
          userId,
          userName,
        });

        // Send joined confirmation to the current user
        ws.send(
          JSON.stringify(
            Message.joinedMessage(
              userId,
              roomId,
              userName,
              `${userName} is Joined succefully in room ${roomId}`
            )
          )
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
        if (!pData.type || !pData.payload) {
          ws.send(
            JSON.stringify(Message.errorMessage("Provide all the fields "))
          );
          return;
        }

        //logic for user find
        const { userId, roomId, message } = pData.payload;

        const isUserPresentInRoom = arr.find(
          (item) => userId === item.userId && roomId === item.roomId
        );

        if (!isUserPresentInRoom) {
          ws.send(
            JSON.stringify(
              Message.errorMessage("You have no acccess to any room")
            )
          );
          return;
        }

        // message brodcast to all user of a room

        arr
          .filter((item) => roomId === item.roomId)
          .map((item) =>
            item.socket.send(
              JSON.stringify(Message.chatMessage(userId,isUserPresentInRoom.userName, message))
            )
          );
      }
    });
  } catch (error) {
    console.log("error", error);
  }

  ws.on("close", () => {
    arr = arr.filter((item) => item.socket !== ws);
    console.log("User disconnected. Cleaned up socket.");
  });
});

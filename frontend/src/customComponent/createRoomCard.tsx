import React, { useState } from "react";
import { useWebSocket } from "../context/webSocket";
import Message from "../messageStructure";

const CreateRoomCard = () => {
  const [userName, setUserName] = useState("");
  const [roomId, setRoomId] = useState("");
  const { ws } = useWebSocket();

  function joinRoom() {

    ws.send(JSON.stringify(Message.joinMessage(userName, roomId)));
  }
  return (
    <div>
      <input
        type="text"
        placeholder="userName"
        onChange={(e) => setUserName(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="room id"
        onChange={(e) => setRoomId(e.target.value)}
      />
      <button onClick={joinRoom}>Join Room</button>
    </div>
  );
};

export default CreateRoomCard;

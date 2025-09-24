import React, { useState } from "react";
import { useWebSocket } from "../context/webSocket";
import Message from "../messageStructure";

const JoinRoomCard = () => {
  const [userName, setUserName] = useState("");
  const [roomId, setRoomId] = useState("");

  const { ws } = useWebSocket();

  function joinRoom() {
    const msg = JSON.stringify(Message.joinMessage(userName, roomId));
    ws.send(msg);
  }

  return (
    <div>
      <input
        type="text"
        placeholder="yuor user Name "
        onChange={(e) => setUserName(e.target.value)}
        value={userName}
      />
      <br />
      <input
        type="text"
        placeholder="your room id"
        onChange={(e) => setRoomId(e.target.value)}
        value={roomId}
      />
      <button onClick={joinRoom}>Join Room </button>
    </div>
  );
};

export default JoinRoomCard;

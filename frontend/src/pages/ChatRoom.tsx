import ChatRoomCard from "@/components/ChatRoomCard";
import useSocket from "@/context/web-scoket";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ChatRoom = () => {
  const { roomId } = useParams();
  const [message, setMessage] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    // Connection opened
    socket.addEventListener("open", (event) => {
      socket.send("Hello Server!");
    });

    // Listen for messages
    socket.addEventListener("message", (event) => {
      console.log("Message from server ", event.data);
    });
  }, []);

  return <ChatRoomCard message={message} />;
};

export default ChatRoom;

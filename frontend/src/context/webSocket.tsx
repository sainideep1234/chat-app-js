import React, { createContext, useContext, useEffect, useState } from "react";
import { useUser } from "./userContext";
const Socket = createContext<any>(null);

export function useWebSocket() {
  return useContext(Socket);
}

const WebSocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [ws, setWs] = useState<WebSocket>();
  const { setMessage } = useUser();

  useEffect(() => {
    const conn = new WebSocket("ws://localhost:8080");

    conn.onmessage = (ev) => {
      console.log("this is what received ", ev);
      const data = JSON.parse(ev.data);

      if (data.type === "chat") {
        setMessage(data.payload);
      }
      if (data.type === "joined") {
        const { message, userName, userId } = data.payload;
        localStorage.setItem("userID", userId);
        localStorage.setItem("userName", userName);
        console.log(
          "All values set to the local storage",
          userId,
          userName,
          message
        );
      }
    };
    setWs(conn);
    return () => conn.close();
  }, []);
  return <Socket.Provider value={{ ws, setWs }}>{children}</Socket.Provider>;
};

export default WebSocketProvider;

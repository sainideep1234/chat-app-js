import { createContext, useContext, useEffect, useState } from "react";

interface WebSocketContextType {
  ws: WebSocket | null;
}

const Socket = createContext<WebSocketContextType>({ ws: null });

export function useWebSocket() {
  return useContext(Socket);
}

export function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    const wss = new WebSocket("ws://localhost:8080");

    // Listen for server responses
    wss.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("📩 Message from server:", data);

      if (data.type === "joined") {
        // store userId from server
        localStorage.setItem("userId", data.payload.userId);
        localStorage.setItem("roomId", data.payload.roomId);
        console.log("✅ Stored userId:", data.payload.userId);
      }

      if (data.type === "error") {
        alert(data.payload.message);
      }
    };

    setWs(wss);

    return () => {
      wss.close();
    };
  }, []);

  return <Socket.Provider value={{ ws }}>{children}</Socket.Provider>;
}

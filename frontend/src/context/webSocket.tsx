import { createContext, useEffect, useState } from "react";

const Socket = createContext(null);

function useWebSocket() {}

function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const [ws, setWs] = useState<WebSocket | null>();

  useEffect(() => {
    const wss = new WebSocket("ws://localhost:8080");
    setWs(wss);
    
    return wss.close();
  }, []);

  return <Socket value={{ ws }}>{children}</Socket>;
}

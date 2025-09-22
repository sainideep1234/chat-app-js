import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./context/user.tsx";
import { WebSocketProvider } from "./context/webSocket.tsx";

createRoot(document.getElementById("root")!).render(
  <WebSocketProvider>
    <UserProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </UserProvider>
  </WebSocketProvider>
);

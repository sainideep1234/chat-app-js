import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ChatRoom from "./pages/ChatRoom";
import JoinChatRoom from "./pages/JoinChatRoom";
import CreateRoom from "./pages/CreateRoom";
import ThemeProvider from "./providers/ThemeProvider";

const App = () => {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/chat/:roomId" element={<ChatRoom />} />
        <Route path="/join-room" element={<JoinChatRoom />} />
        <Route path="/create-room" element={<CreateRoom />} />
      </Routes>
    </ThemeProvider>
  );
};

export default App;

import { Routes, Route } from "react-router-dom";
import JoinRoomCard from "./customComponent/joinRoomCard";
import CreateRoomCard from "./customComponent/createRoomCard";
import ChatRoom from "./customComponent/chatRoom";
import WebSocketProvider from "./context/webSocket";
import UserProvider from "./context/userContext";

const App = () => {
  return (
    <UserProvider>
      <WebSocketProvider>
        <Routes>
          <Route path="/" element={<JoinRoomCard />} />
          <Route path="/create-room" element={<CreateRoomCard />} />
          <Route path="/room/:roomId" element={<ChatRoom />} />
        </Routes>
      </WebSocketProvider>
    </UserProvider>
  );
};

export default App;

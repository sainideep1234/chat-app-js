import React, { useRef, useState } from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit/card";
import { v4 as uuidv4 } from "uuid";

import { Button } from "@/components/ui/8bit/button";
import Copy from "./icons/Copy";
import Check from "./icons/Check";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/8bit/input";
import { useUser } from "@/context/user";
import { useWebSocket } from "@/context/webSocket";

const JoinRoomCard = () => {
  const { user, setUser, roomId, setRoomId } = useUser();
  // const [roomId, setRoomId] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const btnRef = useRef(null);
  const navigate = useNavigate();
  const { ws } = useWebSocket();

  function genrateRoomId() {
    const localRoomId = localStorage.getItem("roomId");
    if (localRoomId) {
      setRoomId(localRoomId!);
    } else {
      const id = uuidv4();
      setRoomId(id);
      localStorage.setItem("roomId", id);
      setTimeout(() => {
        localStorage.removeItem("roomId");
      }, 5000);
    }
  }

  function copyToClipboard() {
    navigator.clipboard
      .writeText(roomId)
      .then(() => {
        setIsCopied(true);
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  }

  function navigateToRoom() {
    if (!ws) return;
    const response = ws.send(
      JSON.stringify({
        type: "join",
        payload: { userName: user, roomId: roomId },
      })
    );
    console.log("resposne from join room " , response)
    navigate(`/chat/${roomId}`);
  }

  return (
    <div className="  max-w-lg w-full ">
      <Card className="w-full mx-auto  text-center p-4 py-8">
        <CardHeader>
          <CardTitle className="font-extrabold text-3xl">
            Create Room{" "}
          </CardTitle>
          <CardDescription>Create your room id</CardDescription>
        </CardHeader>
        <div className="">
          <div className=" my-2">
            {roomId && (
              <>
                <div className="text-[10px] mt-2 mb-2 bg-gray-300  flex gap-4 font-light justify-center items-center rounded-lg  py-6">
                  {roomId}
                  <div onClick={copyToClipboard}>
                    {isCopied ? <Check /> : <Copy />}
                  </div>
                </div>
                <p className="text-[10px] text-red-500 mb-8 font-extrabold">
                  Please copy room Id{" "}
                </p>
              </>
            )}
          </div>

          <Input
            placeholder="Enter userName"
            onChange={(e) => {
              setUser(e.target.value);
            }}
          />
          {roomId ? (
            <Button
              onClick={navigateToRoom}
              variant="outline"
              className="bg-green-500 cursor-pointer  flex justify-center transition-all duration-300 hover:text-gray-600 hover:bg-green-300"
            >
              Join room
            </Button>
          ) : (
            <Button
              ref={btnRef}
              onClick={genrateRoomId}
              variant="outline"
              className="bg-gray-400 transition-all duration-300 hover:text-gray-300 cursor-pointer"
            >
              Genrate Room id
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default JoinRoomCard;

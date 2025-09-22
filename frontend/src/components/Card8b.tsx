import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit/card";
import { Input } from "@/components/ui/8bit/input";
import { Button } from "@/components/ui/8bit/button";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/user";

const Card8b = () => {
  const { setUser, roomId, setRoomId } = useUser();
  const navigate = useNavigate();

  function joinRoom() {
    setTimeout(() => {
      console.log("1 sec to navigate to room ");
      navigate(`/chat/${roomId}`);
    }, 1000);
  }

  return (
    <div className="">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle>Join Room </CardTitle>
          <CardDescription>
            Enter your details to enter in room{" "}
          </CardDescription>
        </CardHeader>
        <div className="p-5">
          <div>
            <h1>UserName</h1>
            <Input
              onChange={(e) => setUser(e.target.value)}
              placeholder="Enter text"
            />
          </div>
          <div className="mb-8 mt-4">
            {" "}
            <h1>Room Id </h1>
            <Input
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="Enter text"
            />
          </div>

          <Button
            onClick={joinRoom}
            variant="outline"
            className="bg-gray-400 transition-all duration-300 hover:text-gray-300 cursor-pointer"
          >
            Join Room{" "}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Card8b;

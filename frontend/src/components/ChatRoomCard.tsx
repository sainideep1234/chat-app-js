import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit/card";
import { Input } from "@/components/ui/8bit/input";

import { Badge } from "@/components/ui/8bit/badge";
import { Avatar, AvatarImage } from "@/components/ui/8bit/avatar";
import Send from "./icons/Send";

const ChatRoomCard = (message: any) => {
  return (
    <>
      <div className="max-w-3xl  w-full h-screen ">
        <h1 className="font-retro text-center text-2xl mb-4 text-gray-500 mt-10">
          Chat Room
        </h1>

        <Card className="w-full  p-8 relative h-[80vh]">
         
          <CardDescription>
            <div className="flex flex-col space-y-6">
              <div className="flex jsutify-start gap-4">
                <Avatar>
                  <AvatarImage
                    src="https://8bitcn.com/images/pixelized-8bitcnorc.jpg"
                    alt="@8bitcn"
                  />
                </Avatar>
                <Badge>hello</Badge>
              </div>
              <div className=" flex justify-end gap-4">
                <Badge className="bg-gray-200 text-black">Badge</Badge>
                <Avatar>
                  <AvatarImage
                    src="https://upload.wikimedia.org/wikipedia/commons/c/c5/Hel_%281889%29_by_Johannes_Gehrts.jpg"
                    alt="@8bitcn"
                  />
                </Avatar>
              </div>
            </div>
          </CardDescription>

          <CardFooter>
            <div className="absolute inset-x-0 w-full bottom-0 px-4 flex  gap-2">
              <Input placeholder="Write your message " className="grow" />
              <button>
                <Send className="hover:text-gray-500" />
              </button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </>
  );
};

export default ChatRoomCard;

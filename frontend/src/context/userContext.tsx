import { createContext, useContext, useState } from "react";
import React from "react";

const User = createContext<any>(null);

interface Message {
  messsage: string;
  userName: string;
  userId: string;
}

export function useUser() {
  return useContext(User);
}

const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [message, setMessage] = useState<Message[]>();
  return (
    <User.Provider value={{ setMessage, message }}>{children}</User.Provider>
  );
};

export default UserProvider;

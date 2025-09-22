import React, { createContext, useState, useContext } from "react";

// Step 1: Create the context
export const UserContext = createContext<any>(null);

export const useUser = () => {
  return useContext(UserContext);
};

// Step 2: Create provider component
export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [roomId, setRoomId] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser, roomId, setRoomId }}>
      {children}
    </UserContext.Provider>
  );
}

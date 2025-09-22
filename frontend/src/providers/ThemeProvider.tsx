import React from "react";

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-gray-50 w-full flex items-center justify-center h-screen ">
      {children}
    </div>
  );
}

export default ThemeProvider;

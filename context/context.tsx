"use client";

import React, { createContext, useState, ReactNode } from "react";

// 1️⃣ Define the context type

export interface AppContextType {
    showPalet : boolean,
    setShowPalet : React.Dispatch<React.SetStateAction<boolean>>;
}

// 2️⃣ Create the context
export const AppContext = createContext <AppContextType | null>(null);

// 3️⃣ Define props for the provider
interface AppContextProviderProps {
  children: ReactNode;
}

// 4️⃣ Create the provider component
export const AppContextProvider: React.FC<AppContextProviderProps> = ({ children }) => {
    const [showPalet , setShowPalet] = useState(false)

    const contextValue : AppContextType = {
    showPalet,
    setShowPalet,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

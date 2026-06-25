"use client";

import { createContext, useContext, useMemo, useState } from "react";

type UserContextValue = {
  displayName: string;
  setDisplayName: (name: string) => void;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [displayName, setDisplayName] = useState("Surya");
  const value = useMemo(() => ({ displayName, setDisplayName }), [displayName]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used inside UserProvider");
  return context;
}

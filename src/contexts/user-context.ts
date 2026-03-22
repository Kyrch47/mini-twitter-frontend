import { createContext } from "react";

export type UserContextValue = {
  userName: string | null;
  userHandle: string | null;
  setUserName: (name: string | null) => void;
};

export const UserContext = createContext<UserContextValue | undefined>(
  undefined
);

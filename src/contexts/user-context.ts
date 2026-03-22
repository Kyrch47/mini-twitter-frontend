import { createContext } from "react";

export type AuthUser = {
  id: number;
  name: string;
};

export type UserContextValue = {
  userId: number | null;
  userName: string | null;
  userHandle: string | null;
  setUser: (user: AuthUser | null) => void;
  setUserName: (name: string | null) => void;
};

export const UserContext = createContext<UserContextValue | undefined>(
  undefined,
);

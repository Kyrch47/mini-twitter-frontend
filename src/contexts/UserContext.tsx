import { type PropsWithChildren, useMemo, useState } from "react";
import { UserContext } from "./user-context";

function toUserHandle(name: string | null) {
  if (!name) {
    return null;
  }

  const normalizedName = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "")
    .replace(/[^a-zA-Z0-9_]/g, "")
    .toLowerCase();

  if (normalizedName.length === 0) {
    return null;
  }

  return `@${normalizedName}`;
}

function UserProvider({ children }: PropsWithChildren) {
  const [userName, setUserName] = useState<string | null>(null);
  const userHandle = useMemo(() => toUserHandle(userName), [userName]);

  const value = useMemo(
    () => ({
      userName,
      userHandle,
      setUserName,
    }),
    [userName, userHandle],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export default UserProvider;

import { type PropsWithChildren, useCallback, useMemo, useState } from "react";
import { type AuthUser, UserContext } from "./user-context";
import { toUserHandle } from "../utils/userHandle";

function UserProvider({ children }: PropsWithChildren) {
  const [userId, setUserId] = useState<number | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const userHandle = useMemo(() => toUserHandle(userName), [userName]);

  const setUser = useCallback((user: AuthUser | null) => {
    setUserId(user?.id ?? null);
    setUserName(user?.name ?? null);
  }, []);

  const value = useMemo(
    () => ({
      userId,
      userName,
      userHandle,
      setUser,
      setUserName,
    }),
    [userId, userName, userHandle, setUser],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export default UserProvider;

import { type PropsWithChildren, useMemo, useState } from "react";
import { UserContext } from "./user-context";

function UserProvider({ children }: PropsWithChildren) {
  const [userName, setUserName] = useState<string | null>(null);

  const value = useMemo(
    () => ({
      userName,
      setUserName,
    }),
    [userName],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export default UserProvider;

import { useMemo, useSyncExternalStore } from "react";
import {
  getAuthUserFromToken,
  getStoredAuthToken,
  hasAuthToken,
  subscribeToAuthToken,
} from "../utils/auth";

function useAuthToken() {
  const token = useSyncExternalStore(
    subscribeToAuthToken,
    getStoredAuthToken,
    () => null,
  );

  const user = useMemo(() => getAuthUserFromToken(token), [token]);
  const isAuthenticated = hasAuthToken(token);

  return {
    token,
    user,
    isAuthenticated,
  };
}

export { useAuthToken };

const TOKEN_KEY = "auth_token";
const AUTH_TOKEN_CHANGED_EVENT = "auth-token-changed";

type AuthTokenUser = {
  id: number | null;
  name: string | null;
};

function emitAuthTokenChanged() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(AUTH_TOKEN_CHANGED_EVENT));
}

function getStoredAuthToken() {
  if (typeof window === "undefined") {
    return null;
  }

  const token = localStorage.getItem(TOKEN_KEY);

  if (!token || token.trim().length === 0) {
    return null;
  }

  return token;
}

function setAuthToken(token: string) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(TOKEN_KEY, token);
  emitAuthTokenChanged();
}

function clearAuthToken() {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(TOKEN_KEY);
  emitAuthTokenChanged();
}

function hasAuthToken(token = getStoredAuthToken()) {
  return Boolean(token);
}

function subscribeToAuthToken(listener: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === TOKEN_KEY) {
      listener();
    }
  };

  window.addEventListener(AUTH_TOKEN_CHANGED_EVENT, listener);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(AUTH_TOKEN_CHANGED_EVENT, listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function decodeJwtPayload(token: string) {
  const parts = token.split(".");

  if (parts.length < 2) {
    return null;
  }

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );
    const payload = atob(padded);
    return JSON.parse(payload) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function getAuthUserFromToken(token = getStoredAuthToken()): AuthTokenUser {
  if (!token) {
    return { id: null, name: null };
  }

  const payload = decodeJwtPayload(token);

  if (!payload) {
    return { id: null, name: null };
  }

  const idSource = payload.sub;
  const normalizedId =
    typeof idSource === "number"
      ? idSource
      : typeof idSource === "string" && idSource.trim() !== ""
        ? Number(idSource)
        : NaN;

  const id = Number.isFinite(normalizedId) ? normalizedId : null;
  const name = typeof payload.name === "string" ? payload.name : null;

  return { id, name };
}

export {
  TOKEN_KEY,
  clearAuthToken,
  getAuthUserFromToken,
  getStoredAuthToken,
  hasAuthToken,
  setAuthToken,
  subscribeToAuthToken,
};

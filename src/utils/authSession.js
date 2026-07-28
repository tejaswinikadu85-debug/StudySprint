const SESSION_KEY = "studysprint_session";

function removeStoredSessions() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

export function saveAuthSession(session, remember = false) {
  try {
    removeStoredSessions();

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(session));

    return true;
  } catch (error) {
    console.error("Unable to save authentication session:", error);
    return false;
  }
}

export function getAuthSession() {
  try {
    const savedSession =
      localStorage.getItem(SESSION_KEY) ??
      sessionStorage.getItem(SESSION_KEY);

    if (!savedSession) {
      return null;
    }

    const parsedSession = JSON.parse(savedSession);

    if (!parsedSession?.user?.email) {
      removeStoredSessions();
      return null;
    }

    return parsedSession;
  } catch (error) {
    console.error("Unable to read authentication session:", error);
    return null;
  }
}

export function clearAuthSession() {
  try {
    removeStoredSessions();
    return true;
  } catch (error) {
    console.error("Unable to clear authentication session:", error);
    return false;
  }
}

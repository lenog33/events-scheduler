import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const TOKEN_KEY = "token";
const USER_KEY = "user";

const AuthContext = createContext(null);

// Liest den User sicher aus localStorage (kaputtes JSON darf die App nicht crashen)
function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  // Lazy Initializer: läuft nur einmal beim Start, daher kein "Flackern" als ausgeloggt
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(readStoredUser);

  const login = useCallback((newToken, newUser) => {
    // Nur id und email speichern, wie in den Akzeptanzkriterien
    const userData = { id: newUser.id, email: newUser.email };

    setToken(newToken);
    setUser(userData);
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  // useMemo: Das Context-Objekt wird nur neu erzeugt, wenn sich etwas ändert.
  // So rendern die Konsumenten nicht unnötig neu.
  const value = useMemo(
    () => ({ token, user, isAuthenticated: Boolean(token), login, logout }),
    [token, user, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Eigener Hook, damit man überall nur useAuth() schreiben muss
// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(
      "useAuth muss innerhalb von <AuthProvider> verwendet werden",
    );
  }
  return context;
}

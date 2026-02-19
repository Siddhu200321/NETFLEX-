import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'netflex_users';
const CURRENT_KEY = 'netflex_current';

/**
 * Get all registered users from localStorage
 */
function getStoredUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Get currently logged-in user from localStorage
 */
function getStoredCurrent() {
  try {
    const data = localStorage.getItem(CURRENT_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

/**
 * Persist users list and optional current session
 */
function setStoredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function setStoredCurrent(user) {
  if (user) {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_KEY);
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setUser(getStoredCurrent());
    setIsReady(true);
  }, []);

  const login = (email, password) => {
    const users = getStoredUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      return { success: false, error: 'Invalid email or password' };
    }
    const session = { email: found.email, name: found.name, password: found.password };
    setStoredCurrent(session);
    setUser(session);
    return { success: true };
  };

  const signup = (email, password, name) => {
    const users = getStoredUsers();
    if (users.some((u) => u.email === email)) {
      return { success: false, error: 'An account with this email already exists' };
    }
    const newUser = { email, password, name };
    setStoredUsers([...users, newUser]);
    setStoredCurrent(newUser);
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setStoredCurrent(null);
    setUser(null);
  };

  const value = {
    user,
    isReady,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userSettings, setUserSettings] = useState(null);

  const getUserSettingsKey = (uid) => `skillmapUserSettings_${uid}`;
  const loadUserSettings = (uid) => {
    try {
      const stored = localStorage.getItem(getUserSettingsKey(uid));
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsLoggedIn(true);
      setUserSettings(loadUserSettings(parsedUser.uid));
    }
  }, []);

  useEffect(() => {
    if (user) {
      setUserSettings(loadUserSettings(user.uid));
    }
  }, [user]);

  const saveUserSettings = (settings) => {
    if (!user) return;
    const key = getUserSettingsKey(user.uid);
    localStorage.setItem(key, JSON.stringify(settings));
    setUserSettings(settings);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.clear(); // Clear all user-specific data
    setUser(null);
    setUserSettings(null);
    setIsLoggedIn(false);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, setUser, isLoggedIn, setIsLoggedIn, userSettings, saveUserSettings, setupComplete: !!userSettings?.setupComplete, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
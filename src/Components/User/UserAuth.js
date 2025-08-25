import React, { createContext, useState } from 'react';

export const UserAuth = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const login = (u) => setUser(u);
  const logout = () => setUser(null);
  return (
    <UserAuth.Provider value={{ user, login, logout }}>
      {children}
    </UserAuth.Provider>
  );
};
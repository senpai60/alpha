import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('pm_user');
    return savedUser ? JSON.parse(savedUser) : {
      name: "Julian Smith",
      username: "juliansmith",
      email: "julian@powermentor.ai",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
      level: 4,
      xp: 1450,
      streak: 8
    };
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('pm_auth') === 'true' || true; // Set to true by default for demo
  });

  useEffect(() => {
    localStorage.setItem('pm_user', JSON.stringify(user));
    localStorage.setItem('pm_auth', isAuthenticated.toString());
  }, [user, isAuthenticated]);

  const login = async (email, password) => {
    // Simulated API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const name = email.split('@')[0];
    setUser({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      username: name.toLowerCase(),
      email: email,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop",
      level: 4,
      xp: 1450,
      streak: 8
    });
    setIsAuthenticated(true);
    return true;
  };

  const signup = async (username, email, password, avatar) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({
      name: username.charAt(0).toUpperCase() + username.slice(1),
      username: username.toLowerCase(),
      email: email,
      avatar: avatar || "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=256&auto=format&fit=crop",
      level: 1,
      xp: 0,
      streak: 1
    });
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('pm_user');
    localStorage.removeItem('pm_auth');
  };

  const updateProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

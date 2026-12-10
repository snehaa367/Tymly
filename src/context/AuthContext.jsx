import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS, DEMO_CREDENTIALS } from '../data/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(() => {
    const saved = localStorage.getItem('tymly_role');
    return (saved && ['student', 'faculty', 'admin'].includes(saved)) ? saved : 'student';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('tymly_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.role && ['student', 'faculty', 'admin'].includes(parsed.role) && DEMO_USERS[parsed.role]) {
          return DEMO_USERS[parsed.role];
        }
        return DEMO_USERS.student;
      } catch (e) {
        return DEMO_USERS.student;
      }
    }
    return DEMO_USERS.student;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('tymly_auth') === 'true';
  });

  const [isDemoMode, setIsDemoMode] = useState(() => {
    return localStorage.getItem('tymly_is_demo') === 'true' || true; // Default to demo environment
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('tymly_role', currentRole);
    localStorage.setItem('tymly_user', JSON.stringify(currentUser));
    localStorage.setItem('tymly_auth', isAuthenticated ? 'true' : 'false');
    localStorage.setItem('tymly_is_demo', isDemoMode ? 'true' : 'false');
  }, [currentRole, currentUser, isAuthenticated, isDemoMode]);

  const loginAsRole = (role) => {
    const targetRole = DEMO_USERS[role] ? role : 'student';
    const user = DEMO_USERS[targetRole];
    setCurrentRole(targetRole);
    setCurrentUser(user);
    setIsAuthenticated(true);
    setIsDemoMode(true);
    return user;
  };

  const loginWithCredentials = (email, password, role = 'student') => {
    // Check if matching any of the 4 demo accounts by email
    const trimmedEmail = email?.trim().toLowerCase();
    const demoMatch = DEMO_CREDENTIALS.accounts.find(
      (acc) => acc.email.toLowerCase() === trimmedEmail
    );

    let resolvedRole = role;
    let resolvedUser = DEMO_USERS[role] || DEMO_USERS.student;

    if (demoMatch) {
      resolvedRole = demoMatch.role;
      resolvedUser = DEMO_USERS[demoMatch.role];
      setIsDemoMode(true);
    } else if (password === DEMO_CREDENTIALS.password) {
      resolvedRole = role;
      resolvedUser = DEMO_USERS[role] || DEMO_USERS.student;
      setIsDemoMode(true);
    } else {
      const baseUser = DEMO_USERS[role] || DEMO_USERS.student;
      resolvedUser = {
        ...baseUser,
        email: email || baseUser.email,
        name: email ? email.split('@')[0].replace('.', ' ') : baseUser.name,
      };
    }

    setCurrentRole(resolvedRole);
    setCurrentUser(resolvedUser);
    setIsAuthenticated(true);
    return resolvedUser;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('tymly_auth');
  };

  const switchRole = (newRole) => {
    const targetRole = DEMO_USERS[newRole] ? newRole : 'student';
    const user = DEMO_USERS[targetRole];
    setCurrentRole(targetRole);
    setCurrentUser(user);
    setIsAuthenticated(true);
    setIsDemoMode(true);
  };

  const updateProfile = (updates) => {
    setCurrentUser((prev) => {
      const next = { ...prev, ...updates };
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        currentRole,
        isAuthenticated,
        isDemoMode,
        demoCredentials: DEMO_CREDENTIALS,
        loginAsRole,
        loginWithCredentials,
        logout,
        switchRole,
        updateProfile,
      }}
    >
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

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiPost } from '@/lib/api';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface UserSession {
  location: string;
  lastLogin: Date;
}

interface AuthContextType {
  user: User | null;
  userSession: UserSession | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, otp: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedSession = localStorage.getItem('userSession');
    
    if (storedUser && storedSession) {
      setUser(JSON.parse(storedUser));
      setUserSession({
        ...JSON.parse(storedSession),
        lastLogin: new Date(JSON.parse(storedSession).lastLogin)
      });
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, _otp: string): Promise<boolean> => {
    try {
      await apiPost('/api/login', { email, password });

      const loggedInUser: User = {
        id: 0,
        name: 'Administrator',
        email,
        role: 'Admin'
      };

      const session: UserSession = {
        location: 'Unknown',
        lastLogin: new Date()
      };

      setUser(loggedInUser);
      setUserSession(session);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      localStorage.setItem('userSession', JSON.stringify(session));
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setUserSession(null);
    localStorage.removeItem('user');
    localStorage.removeItem('userSession');
  };

  const value: AuthContextType = {
    user,
    userSession,
    isAuthenticated: !!user,
    login,
    logout,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
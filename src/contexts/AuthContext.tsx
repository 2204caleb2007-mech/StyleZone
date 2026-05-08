import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, UserRole } from '@/types';
import axios from 'axios';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (email: string, password: string, name: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Permission matrix based on roles
const rolePermissions: Record<UserRole, string[]> = {
  admin: [
    'manage_users',
    'manage_products',
    'manage_plans',
    'manage_pricing',
    'manage_subscriptions',
    'manage_invoices',
    'manage_payments',
    'manage_discounts',
    'manage_taxes',
    'view_reports',
    'export_reports',
    'view_audit_logs',
  ],
  staff: [
    'view_products',
    'manage_subscriptions',
    'manage_invoices',
    'manage_payments',
    'view_reports',
  ],
  customer: [
    'view_own_subscriptions',
    'view_own_invoices',
    'view_own_payments',
    'manage_own_profile',
  ],
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing token on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          // You could optionally verify token with backend here
          setUser(JSON.parse(savedUser));
        } catch (e) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token, user: userData } = response.data;

      const formattedUser: User = {
        id: userData.id,
        email: userData.email,
        name: userData.first_name || userData.name || email.split('@')[0],
        role: userData.role as UserRole,
        createdAt: new Date(),
      };

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(formattedUser));
      setUser(formattedUser);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      const [firstName, ...lastNameParts] = name.split(' ');
      const lastName = lastNameParts.join(' ') || '';

      const response = await axios.post('/api/auth/register', {
        email,
        password,
        firstName,
        lastName
      });

      const { token, user: userData } = response.data;

      const formattedUser: User = {
        id: userData.id,
        email: userData.email,
        name: userData.first_name || userData.name || name,
        role: userData.role as UserRole,
        createdAt: new Date(),
      };

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(formattedUser));
      setUser(formattedUser);
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    setIsLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const hasPermission = useCallback((permission: string): boolean => {
    if (!user) return false;
    return rolePermissions[user.role]?.includes(permission) ?? false;
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        signup,
        resetPassword,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

'use client';

import type { User, UserRole } from '@/lib/auth';
import { users } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import * as React from 'react';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const router = useRouter();

  const login = (role: UserRole) => {
    const userToLogin = users.find(u => u.role === role);
    if (userToLogin) {
      setUser(userToLogin);
      // Redirect based on role
      switch(role) {
        case 'Master Admin':
          router.push('/dashboard');
          break;
        case 'Produksi':
          router.push('/produksi');
          break;
        case 'Logistik':
          router.push('/logistik');
          break;
        case 'Bisdev':
          router.push('/bisdev');
          break;
        case 'Admin Penjualan':
          router.push('/admin-penjualan');
          break;
        case 'Warehouse':
          router.push('/warehouse');
          break;
        case 'Quality Control':
          router.push('/quality-control');
          break;
        case 'Trainer':
          router.push('/trainer');
          break;
        case 'Finance':
          router.push('/finance');
          break;
        case 'IT':
          router.push('/it');
          break;
        default:
          router.push('/dashboard');
      }
    }
  };

  const logout = () => {
    setUser(null);
    router.push('/login');
  };

  const value = { user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

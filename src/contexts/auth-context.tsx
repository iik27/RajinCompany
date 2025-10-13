'use client';

import type { User, UserRole } from '@/lib/auth';
import { users } from '@/lib/auth';
import { useRouter, usePathname } from 'next/navigation';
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
  const pathname = usePathname();

  React.useEffect(() => {
    try {
      const storedUserRole = localStorage.getItem('userRole') as UserRole | null;
      if (storedUserRole) {
        const userToLogin = users.find(u => u.role === storedUserRole);
        if (userToLogin) {
          setUser(userToLogin);
        } else {
          // If role is invalid, clear storage and redirect
          localStorage.removeItem('userRole');
          if (pathname !== '/login') {
            router.push('/login');
          }
        }
      } else {
         if (pathname !== '/login') {
            router.push('/login');
         }
      }
    } catch (error) {
        console.error("Could not access localStorage:", error);
        if (pathname !== '/login') {
            router.push('/login');
        }
    }
  }, [router, pathname]);


  const login = (role: UserRole) => {
    const userToLogin = users.find(u => u.role === role);
    if (userToLogin) {
      try {
        localStorage.setItem('userRole', role);
      } catch (error) {
        console.error("Could not access localStorage:", error);
      }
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
    try {
        localStorage.removeItem('userRole');
    } catch (error) {
        console.error("Could not access localStorage:", error);
    }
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

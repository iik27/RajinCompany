'use client';

import type { User, UserRole } from '@/lib/auth';
import { users } from '@/lib/auth';
import { useRouter, usePathname } from 'next/navigation';
import * as React from 'react';
import { FirebaseContext } from '@/firebase/provider'; // Import FirebaseContext
import { signInAnonymously } from 'firebase/auth';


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
  // useFirebase hook might fail if used on a page outside the provider,
  // so we get the services lazily or handle the case where they are not available.
  const firebaseContext = React.useContext(FirebaseContext);


  React.useEffect(() => {
    try {
      const storedUserRole = localStorage.getItem('userRole') as UserRole | null;
      if (storedUserRole) {
        const userToLogin = users.find(u => u.role === storedUserRole);
        if (userToLogin) {
          setUser(userToLogin);
          // Also ensure firebase auth state is synced
          if (firebaseContext?.auth && !firebaseContext.auth.currentUser) {
            signInAnonymously(firebaseContext.auth).catch(error => {
              console.error("Anonymous sign-in on refresh failed:", error);
            });
          }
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
  }, [router, pathname, firebaseContext]);


  const login = async (role: UserRole) => {
    const userToLogin = users.find(u => u.role === role);
    if (userToLogin && firebaseContext?.auth) {
      try {
        await signInAnonymously(firebaseContext.auth);
        localStorage.setItem('userRole', role);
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
      } catch(error) {
        console.error("Firebase anonymous sign-in failed", error);
      }
    }
  };

  const logout = () => {
    if (firebaseContext?.auth.currentUser) {
      firebaseContext.auth.signOut();
    }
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

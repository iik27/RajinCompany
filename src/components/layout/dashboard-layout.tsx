'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import * as React from 'react';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardLayout({ children, pageTitle }: { children: React.ReactNode; pageTitle: string }) {
  const { user } = useAuth();
  const router = useRouter();
  
  React.useEffect(() => {
    // A small delay to allow the auth context to initialize from localStorage
    const timer = setTimeout(() => {
      if (!user) {
        router.push('/login');
      }
    }, 200); // Increased delay slightly
    return () => clearTimeout(timer);
  }, [user, router]);


  if (!user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset className="flex flex-col flex-1 h-screen">
          <Header pageTitle={pageTitle} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scroll-smooth">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

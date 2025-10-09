'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import * as React from 'react';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';

type SidebarContextType = {
  activeSection: string;
};

const DashboardContext = React.createContext<SidebarContextType | null>(null);

export function useSidebar() {
    const context = React.useContext(DashboardContext);
    if (!context) {
        throw new Error("useSidebar must be used within a DashboardLayout provider");
    }
    return context;
}

export function DashboardLayout({ children, pageTitle }: { children: React.ReactNode; pageTitle: string }) {
  const { user } = useAuth();
  const router = useRouter();
  const [activeSection, setActiveSection] = React.useState('');
  const mainRef = React.useRef<HTMLElement>(null);


  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (!user) {
        router.push('/login');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [user, router]);
  
  React.useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const handleScroll = () => {
        const sections = mainEl.querySelectorAll('[data-section]');
        let currentSection = '';
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom > 100) { // 100px threshold from top
                currentSection = section.id;
            }
        });
        
        if (currentSection) {
          setActiveSection(currentSection);
        } else if (mainEl.scrollTop === 0) {
          // If scrolled to top, set the first section as active
          const firstSection = mainEl.querySelector('[data-section]');
          if (firstSection) {
            setActiveSection(firstSection.id);
          }
        }
    };
    
    mainEl.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => mainEl.removeEventListener('scroll', handleScroll);
  }, [children]); // Re-run when children change to find new sections


  if (!user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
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

  const contextValue = { activeSection };

  return (
    <DashboardContext.Provider value={contextValue}>
      <SidebarProvider>
        <div className="flex min-h-screen">
          <Sidebar>
            <AppSidebar />
          </Sidebar>
          <SidebarInset className="flex flex-col">
            <Header pageTitle={pageTitle} />
            <main ref={mainRef} className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scroll-smooth">
              {children}
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </DashboardContext.Provider>
  );
}

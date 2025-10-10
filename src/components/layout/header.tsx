'use client';

import { Bell } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function Header({ pageTitle }: { pageTitle: string }) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex items-center gap-2 md:hidden">
        <SidebarTrigger />
      </div>

      <h1 className="text-xl font-semibold md:text-2xl font-headline">{pageTitle}</h1>

      <div className="ml-auto flex items-center gap-2">
        <Button asChild variant="ghost" size="icon" className="rounded-full">
          <Link href="/notifications">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}

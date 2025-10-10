'use client';

import { Bell } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { AppBreadcrumb } from './app-breadcrumb';

export function Header({ pageTitle }: { pageTitle: string }) {
  return (
    <header className="sticky top-0 z-10 flex h-auto min-h-14 flex-col items-start gap-1 border-b bg-background px-4 py-2 sm:static sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex w-full items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold md:text-2xl font-headline">{pageTitle}</h1>
        <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" className="rounded-full">
            <Link href="/notifications">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Toggle notifications</span>
            </Link>
            </Button>
        </div>
      </div>
      <AppBreadcrumb />
    </header>
  );
}
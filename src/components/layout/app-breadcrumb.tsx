
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import type { UserRole } from '@/lib/auth';

function toTitleCase(str: string) {
  return str.replace(/-/g, ' ').replace(/\w\S*/g, (txt) => {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

const roleToHomePath: Record<UserRole, string> = {
    'Master Admin': '/dashboard',
    'Produksi': '/produksi',
    'Logistik': '/logistik',
    'Bisdev': '/bisdev',
    'Admin Penjualan': '/admin-penjualan',
    'Finance': '/finance',
    'IT': '/it',
    'Warehouse': '/warehouse',
    'Quality Control': '/quality-control',
    'Trainer': '/trainer',
};

export function AppBreadcrumb() {
  const pathname = usePathname();
  const { user } = useAuth();
  const segments = pathname.split('/').filter(Boolean);

  const homePath = user ? roleToHomePath[user.role] || '/dashboard' : '/login';

  // Don't show breadcrumbs on the user's root dashboard page
  if (pathname === homePath) {
    return null;
  }
  
  // Or if it's not a "page" that should have them
  if (segments.length === 0 || pathname === '/login' || pathname === '/notifications') {
      return null;
  }
  
  // Don't show breadcrumbs if there is only one segment and it's the homepage for the current user
  if (segments.length === 1 && `/${segments[0]}` === homePath) {
    return null;
  }


  return (
    <Breadcrumb className="hidden md:flex mt-1">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={homePath}>Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join('/')}`;
          const isLast = index === segments.length - 1;
          
          const homeSegment = homePath.replace('/', '');
          if (index === 0 && segment === homeSegment) {
              return null;
          }

          return (
            <React.Fragment key={href}>
              <BreadcrumbSeparator>
                <ChevronRight />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink
                  asChild
                  className={cn(isLast && 'text-foreground')}
                >
                  <Link href={href}>{toTitleCase(segment)}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

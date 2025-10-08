'use client';

import { useAuth } from '@/contexts/auth-context';
import {
  Bell,
  BrainCircuit,
  Boxes,
  ChevronDown,
  LayoutDashboard,
  LineChart,
  LogOut,
  Settings,
  Truck,
  Users,
  Warehouse,
  ShieldCheck,
  Handshake,
  BookUser,
  ShoppingCart,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

import { Logo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';

const navItems = {
  'Master Admin': [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/produksi', icon: Boxes, label: 'Produksi' },
    { href: '/logistik', icon: Truck, label: 'Logistik' },
    { href: '/bisdev', icon: LineChart, label: 'Bisdev' },
    { href: '/admin-penjualan', icon: ShoppingCart, label: 'Admin Penjualan' },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
    { href: '/warehouse', icon: Warehouse, label: 'Warehouse' },
    { href: '/quality-control', icon: ShieldCheck, label: 'Quality Control' },
    { href: '/trainer', icon: BookUser, label: 'Trainer' },
  ],
  Produksi: [
    { href: '/produksi', icon: Boxes, label: 'Produksi' },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
  ],
  Logistik: [
    { href: '/logistik', icon: Truck, label: 'Logistik' },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
  ],
  Bisdev: [
    { href: '/bisdev', icon: LineChart, label: 'Bisdev' },
  ],
  'Admin Penjualan': [
      { href: '/admin-penjualan', icon: ShoppingCart, label: 'Manajemen Order' },
  ],
  Warehouse: [
      { href: '/warehouse', icon: Warehouse, label: 'Warehouse' },
  ],
  'Quality Control': [
      { href: '/quality-control', icon: ShieldCheck, label: 'Quality Control' },
  ],
  Trainer: [
      { href: '/trainer', icon: BookUser, label: 'Training Schedule' },
  ]
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = React.useState({ settings: false });

  if (!user) return null;

  const userNavItems = navItems[user.role] || [];

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-3">
          <Logo className="w-8 h-8 text-sidebar-primary" />
          <span className="text-xl font-semibold text-white group-data-[collapsible=icon]:hidden">
            Rajin Co.
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {userNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                icon={<item.icon />}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  {item.label}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}

          {user.role === 'Master Admin' && (
            <SidebarMenuItem>
              <SidebarMenuButton
                icon={<Settings />}
                onClick={() => setOpen((p) => ({ ...p, settings: !p.settings }))}
                data-state={open.settings ? 'open' : 'closed'}
              >
                Settings
                <ChevronDown className="ml-auto size-4 transition-transform group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
              {open.settings && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild icon={<Users />} isActive={pathname.startsWith('/settings/permissions')}>
                        <Link href="/settings/permissions">
                            Permissions
                        </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild icon={<Bell />}>
                        <Link href="#">
                            Notifications
                        </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-auto w-full justify-start p-2 text-left text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start group-data-[collapsible=icon]:hidden">
                  <span className="text-sm font-medium">{user.name}</span>
                  <span className="text-xs text-sidebar-foreground/70">{user.role}</span>
                </div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </>
  );
}

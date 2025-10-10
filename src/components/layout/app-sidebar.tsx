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
  BookUser,
  ShoppingCart,
  FileText,
  Building,
  UserPlus,
  ClipboardList,
  Calendar,
  PackageSearch,
  Landmark,
  MonitorSmartphone,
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
import { cn } from '@/lib/utils';
import { useSidebar } from './dashboard-layout';

type NavItem = {
  href: string;
  icon: React.ElementType;
  label: string;
  subItems?: {
    href: string;
    label: string;
  }[];
};

const navItems: Record<string, NavItem[]> = {
  'Master Admin': [
    { 
      href: '/dashboard', 
      icon: LayoutDashboard, 
      label: 'Dashboard',
      subItems: [
        { href: '#overview-stats', label: 'Overview' },
        { href: '#order-approval', label: 'Order Approval' },
        { href: '#production-report', label: 'Production Report' },
        { href: '#recent-activity', label: 'Recent Activity' },
        { href: '#user-management', label: 'User Management' },
      ]
    },
    { 
      href: '/produksi', 
      icon: Boxes, 
      label: 'Produksi',
      subItems: [
        { href: '#production-monitoring', label: 'Monitoring' },
        { href: '#production-plan', label: 'Production Plan' },
        { href: '#supplier-list', label: 'Suppliers' },
        { href: '#production-output', label: 'Record Output' },
        { href: '#material-purchase', label: 'Record Purchase' },
        { href: '#machine-repair', label: 'Machine Repair' },
        { href: '#funding-request', label: 'Funding Request' },
      ]
    },
    { href: '/logistik', icon: Truck, label: 'Logistik', subItems: [
        { href: '#delivery-list', label: 'Delivery List' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
    { href: '/bisdev', icon: LineChart, label: 'Bisdev', subItems: [
        { href: '#add-outlet', label: 'Add Outlet' },
        { href: '#sales-analysis', label: 'Sales Analysis' },
        { href: '#data-analysis', label: 'Data Analysis' },
        { href: '#franchise-outlets', label: 'Franchise Outlets' },
        { href: '#partner-pipeline', label: 'Partner Pipeline' },
        { href: '#outlet-rewards', label: 'Outlet Rewards' },
        { href: '#market-survey', label: 'Market Survey' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
    { href: '/admin-penjualan', icon: ShoppingCart, label: 'Admin Penjualan', subItems: [
        { href: '#pre-order', label: 'Pre-Order Form' },
        { href: '#document-printing', label: 'Print Documents' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
        { href: '#order-history', label: 'Order History' },
    ] },
    { href: '/finance', icon: Landmark, label: 'Finance', subItems: [
        { href: '#funding-requests', label: 'Funding Requests' }
    ] },
     { href: '/it', icon: MonitorSmartphone, label: 'IT (POS)' },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
    { href: '/warehouse', icon: Warehouse, label: 'Warehouse', subItems: [
        { href: '#inventory-status', label: 'Inventory Status' },
        { href: '#upcoming-openings', label: 'Upcoming Openings' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
    { href: '/quality-control', icon: ShieldCheck, label: 'Quality Control', subItems: [
        { href: '#product-inspection', label: 'Product Inspection' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
    { href: '/trainer', icon: BookUser, label: 'Trainer', subItems: [
        { href: '#upcoming-trainings', label: 'Upcoming Trainings' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
        { href: '#existing-outlets', label: 'Existing Outlets' },
    ] },
  ],
  Produksi: [
    { 
      href: '/produksi', 
      icon: Boxes, 
      label: 'Produksi',
      subItems: [
        { href: '#production-monitoring', label: 'Monitoring' },
        { href: '#production-plan', label: 'Production Plan' },
        { href: '#supplier-list', label: 'Suppliers' },
        { href: '#production-output', label: 'Record Output' },
        { href: '#material-purchase', label: 'Record Purchase' },
        { href: '#machine-repair', label: 'Machine Repair' },
        { href: '#funding-request', label: 'Funding Request' },
      ]
    },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
  ],
  Logistik: [
    { href: '/logistik', icon: Truck, label: 'Logistik', subItems: [
        { href: '#delivery-list', label: 'Delivery List' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
  ],
  Bisdev: [
    { href: '/bisdev', icon: LineChart, label: 'Bisdev', subItems: [
        { href: '#add-outlet', label: 'Add Outlet' },
        { href: '#sales-analysis', label: 'Sales Analysis' },
        { href: '#data-analysis', label: 'Data Analysis' },
        { href: '#franchise-outlets', label: 'Franchise Outlets' },
        { href: '#partner-pipeline', label: 'Partner Pipeline' },
        { href: '#outlet-rewards', label: 'Outlet Rewards' },
        { href: '#market-survey', label: 'Market Survey' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
  ],
  'Admin Penjualan': [
      { href: '/admin-penjualan', icon: ShoppingCart, label: 'Manajemen Order', subItems: [
        { href: '#pre-order', label: 'Pre-Order Form' },
        { href: '#document-printing', label: 'Print Documents' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
        { href: '#order-history', label: 'Order History' },
    ] },
  ],
  Finance: [
    { href: '/finance', icon: Landmark, label: 'Finance Dashboard', subItems: [
        { href: '#funding-requests', label: 'Funding Requests' }
    ] },
  ],
  IT: [
    { href: '/it', icon: MonitorSmartphone, label: 'POS Management', subItems: [
        { href: '#menu-management', label: 'Menu Management' },
        { href: '#employee-management', label: 'Employee Management' },
        { href: '#voucher-management', label: 'Voucher Management' },
        { href: '#payment-management', label: 'Payment Methods' },
    ] },
  ],
  Warehouse: [
      { href: '/warehouse', icon: Warehouse, label: 'Warehouse', subItems: [
        { href: '#inventory-status', label: 'Inventory Status' },
        { href: '#upcoming-openings', label: 'Upcoming Openings' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
  ],
  'Quality Control': [
      { href: '/quality-control', icon: ShieldCheck, label: 'Quality Control', subItems: [
        { href: '#product-inspection', label: 'Product Inspection' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
    ] },
  ],
  Trainer: [
      { href: '/trainer', icon: BookUser, label: 'Training Schedule', subItems: [
        { href: '#upcoming-trainings', label: 'Upcoming Trainings' },
        { href: '#funding-request', label: 'Funding Request' },
        { href: '#production-report', label: 'Production Report' },
        { href: '#existing-outlets', label: 'Existing Outlets' },
    ] },
  ]
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const { activeSection } = useSidebar();
  const [open, setOpen] = React.useState({ settings: false });

  if (!user) return null;

  const userNavItems = navItems[user.role] || [];

  return (
    <>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <Logo className="w-10 h-10" />
              <span className="text-xl font-semibold text-white group-data-[collapsible=icon]:hidden">
                Baker Old
              </span>
            </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {userNavItems.map((item) => {
            const isPageActive = pathname === item.href;
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isPageActive}
                  icon={<item.icon />}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    {item.label}
                  </Link>
                </SidebarMenuButton>
                {isPageActive && item.subItems && (
                  <SidebarMenuSub>
                    {item.subItems.map(subItem => (
                      <SidebarMenuSubItem key={subItem.href}>
                         <SidebarMenuSubButton 
                            asChild
                            isActive={activeSection === subItem.href.substring(1)}
                          >
                           <Link href={subItem.href}>
                             {subItem.label}
                           </Link>
                         </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
            )
          })}

          {user.role === 'Master Admin' && (
            <SidebarMenuItem>
              <SidebarMenuButton
                icon={<Settings />}
                onClick={() => setOpen((p) => ({ ...p, settings: !p.settings }))}
                data-state={open.settings ? 'open' : 'closed'}
                isActive={pathname.startsWith('/settings')}
              >
                Settings
                <ChevronDown className="ml-auto size-4 transition-transform group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
              {(open.settings || pathname.startsWith('/settings')) && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild icon={<Users />} isActive={pathname.startsWith('/settings/permissions')}>
                        <Link href="/settings/permissions">
                            Permissions
                        </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild icon={<Bell />} isActive={pathname === '/notifications'}>
                        <Link href="/notifications">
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

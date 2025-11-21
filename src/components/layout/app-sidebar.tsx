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
  PieChart,
  UserCog,
  Wrench,
  FileSignature,
  DollarSign,
  TicketPercent,
  CreditCard,
  Container,
  History,
  Factory,
  FileSearch,
  Building2,
  UserRoundCog,
  BookOpenCheck,
  TrendingUp,
  Edit,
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

type NavSubItem = {
  href: string;
  label: string;
  icon: React.ElementType;
};

type NavItem = {
  href?: string;
  icon: React.ElementType;
  label: string;
  subItems?: NavSubItem[];
};

const navItems: Record<string, NavItem[]> = {
  'Master Admin': [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { 
      icon: Factory, 
      label: 'Produksi',
      subItems: [
        { href: '/produksi', label: 'Dashboard Produksi', icon: PieChart },
        { href: '/produksi/monitoring', label: 'Monitoring', icon: Boxes },
        { href: '/produksi/suppliers', label: 'Suppliers', icon: Users },
        { href: '/produksi/request-repair', label: 'Perbaikan Mesin', icon: Wrench },
        { href: '/produksi/reports', label: 'Laporan', icon: FileText },
      ]
    },
    { 
      icon: Truck, 
      label: 'Logistik', 
      subItems: [
        { href: '/logistik', label: 'Dashboard Logistik', icon: PieChart },
        { href: '/logistik/deliveries', label: 'Pengiriman', icon: Truck },
      ] 
    },
    { 
      icon: LineChart, 
      label: 'Bisdev', 
      subItems: [
        { href: '/bisdev', label: 'Dashboard Bisdev', icon: PieChart },
        { href: '/bisdev/sales-analysis', label: 'Analisis Penjualan', icon: TrendingUp },
        { href: '/bisdev/outlets', label: 'Manajemen Outlet', icon: Building },
        { href: '/bisdev/pipeline', label: 'Partner Pipeline', icon: UserPlus },
        { href: '/bisdev/contracts', label: 'Manajemen Kontrak', icon: FileSignature },
        { href: '/bisdev/surveys', label: 'Survei Pasar', icon: FileSearch },
      ] 
    },
    { 
      icon: ShoppingCart, 
      label: 'Admin Penjualan', 
      subItems: [
        { href: '/admin-penjualan', label: 'Dashboard Penjualan', icon: PieChart },
        { href: '/admin-penjualan/orders', label: 'Riwayat Order', icon: History },
      ]
    },
    { 
      icon: Landmark, 
      label: 'Finance', 
      subItems: [
        { href: '/finance', label: 'Dashboard Finance', icon: PieChart },
        { href: '/finance/funding-requests', label: 'Permintaan Dana', icon: DollarSign },
        { href: '/finance/transactions', label: 'Riwayat Transaksi', icon: History },
        { href: '/finance/record-transaction', label: 'Catat Transaksi', icon: Edit },
        { href: '/finance/budgeting', label: 'Anggaran', icon: Container },
      ] 
    },
    { 
      icon: MonitorSmartphone, 
      label: 'IT (POS)',
      subItems: [
        { href: '/it', label: 'Dashboard IT', icon: PieChart },
        { href: '/it/outlets', label: 'Manajemen Outlet', icon: Building },
        { href: '/it/menu', label: 'Manajemen Menu', icon: ClipboardList },
        { href: '/it/employees', label: 'Karyawan POS', icon: Users },
        { href: '/it/vouchers', label: 'Voucher', icon: TicketPercent },
        { href: '/it/payments', label: 'Metode Pembayaran', icon: CreditCard },
        { href: '/it/kasir-training', label: 'Latihan Kasir', icon: BookOpenCheck },
      ]
    },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
    { 
      icon: Warehouse, 
      label: 'Warehouse', 
      subItems: [
        { href: '/warehouse', label: 'Dashboard Gudang', icon: PieChart },
        { href: '/warehouse/inventory', label: 'Status Inventaris', icon: PackageSearch },
        { href: '/warehouse/openings', label: 'Jadwal Outlet Baru', icon: Calendar },
      ] 
    },
    { 
      icon: ShieldCheck, 
      label: 'Quality Control',
       subItems: [
        { href: '/quality-control', label: 'Dashboard QC', icon: PieChart },
        { href: '/quality-control/inspections', label: 'Inspeksi Produk', icon: PackageSearch },
      ]
    },
    { 
      icon: BookUser, 
      label: 'Trainer',
      subItems: [
        { href: '/trainer', label: 'Dashboard Trainer', icon: PieChart },
        { href: '/trainer/trainings', label: 'Jadwal Training', icon: Calendar },
        { href: '/trainer/outlets', label: 'Data Outlet', icon: Building },
      ]
    },
  ],
  Produksi: [
    { href: '/produksi', label: 'Dashboard', icon: PieChart },
    { href: '/produksi/monitoring', label: 'Monitoring', icon: Boxes },
    { href: '/produksi/suppliers', label: 'Suppliers', icon: Users },
    { href: '/produksi/request-repair', label: 'Perbaikan Mesin', icon: Wrench },
    { href: '/produksi/reports', label: 'Laporan', icon: FileText },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
    { href: '/produksi/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ],
  Logistik: [
    { href: '/logistik', label: 'Dashboard', icon: PieChart },
    { href: '/logistik/deliveries', label: 'Pengiriman', icon: Truck },
    { href: '/inventory', icon: BrainCircuit, label: 'Inventory AI' },
    { href: '/logistik/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ],
  Bisdev: [
    { href: '/bisdev', label: 'Dashboard', icon: PieChart },
    { href: '/bisdev/sales-analysis', label: 'Analisis Penjualan', icon: TrendingUp },
    { href: '/bisdev/outlets', label: 'Manajemen Outlet', icon: Building },
    { href: '/bisdev/pipeline', label: 'Partner Pipeline', icon: UserPlus },
    { href: '/bisdev/contracts', label: 'Manajemen Kontrak', icon: FileSignature },
    { href: '/bisdev/surveys', label: 'Survei Pasar', icon: FileSearch },
    { href: '/bisdev/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ],
  'Admin Penjualan': [
    { href: '/admin-penjualan', label: 'Dashboard', icon: PieChart },
    { href: '/admin-penjualan/orders', label: 'Riwayat Order', icon: History },
    { href: '/admin-penjualan/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ],
  Finance: [
    { href: '/finance', label: 'Dashboard', icon: PieChart },
    { href: '/finance/funding-requests', label: 'Permintaan Dana', icon: DollarSign },
    { href: '/finance/transactions', label: 'Riwayat Transaksi', icon: History },
    { href: '/finance/record-transaction', label: 'Catat Transaksi', icon: Edit },
    { href: '/finance/budgeting', label: 'Anggaran', icon: Container },
  ],
  IT: [
    { href: '/it', label: 'Dashboard', icon: PieChart },
    { href: '/it/outlets', label: 'Manajemen Outlet', icon: Building },
    { href: '/it/menu', label: 'Manajemen Menu', icon: ClipboardList },
    { href: '/it/employees', label: 'Karyawan POS', icon: Users },
    { href: '/it/vouchers', label: 'Voucher', icon: TicketPercent },
    { href: '/it/payments', label: 'Metode Pembayaran', icon: CreditCard },
    { href: '/it/kasir-training', label: 'Latihan Kasir', icon: BookOpenCheck },
  ],
  Warehouse: [
    { href: '/warehouse', label: 'Dashboard', icon: PieChart },
    { href: '/warehouse/inventory', label: 'Status Inventaris', icon: PackageSearch },
    { href: '/warehouse/openings', label: 'Jadwal Outlet Baru', icon: Calendar },
    { href: '/warehouse/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ],
  'Quality Control': [
    { href: '/quality-control', label: 'Dashboard', icon: PieChart },
    { href: '/quality-control/inspections', label: 'Inspeksi Produk', icon: PackageSearch },
    { href: '/quality-control/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ],
  Trainer: [
    { href: '/trainer', label: 'Dashboard', icon: PieChart },
    { href: '/trainer/trainings', label: 'Jadwal Training', icon: Calendar },
    { href: '/trainer/outlets', label: 'Data Outlet', icon: Building },
    { href: '/trainer/funding-request', label: 'Ajukan Dana', icon: DollarSign },
  ]
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (user && navItems[user.role]) {
      const newOpenItems: Record<string, boolean> = {};
      const allNavItems = [...navItems[user.role], ...(user.role === 'Master Admin' ? [{label: 'Settings', subItems: [
        { href: '/settings/general', label: 'General', icon: Building2 },
        { href: '/settings/users', label: 'Users', icon: Users },
        { href: '/settings/roles', label: 'Roles & Permissions', icon: UserRoundCog },
        { href: '/settings/notifications', label: 'Notifications', icon: Bell },
      ]}] : [])];

      allNavItems.forEach(item => {
        if (item.subItems && item.subItems.some(sub => pathname.startsWith(sub.href))) {
          newOpenItems[item.label] = true;
        } else if (item.href && pathname.startsWith(item.href) && item.subItems) {
           newOpenItems[item.label] = true;
        }
      });
      if (pathname.startsWith('/settings')) {
        newOpenItems['Settings'] = true;
      }
      setOpenItems(newOpenItems);
    }
  }, [pathname, user]);

  if (!user) return null;

  const userNavItems = navItems[user.role] || [];
  
  const toggleItem = (label: string) => {
    setOpenItems(prev => ({...prev, [label]: !prev[label]}));
  }

  return (
    <>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <Logo className="w-10 h-10" />
              <span className="text-xl font-semibold text-white group-data-[collapsible=icon]:hidden">
                Rajin Company
              </span>
            </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {userNavItems.map((item) => {
            const isPageActive = item.href === pathname;
            const isParentActive = item.subItems?.some(sub => pathname.startsWith(sub.href));
            const isOpen = openItems[item.label] || isParentActive;

            if (item.subItems) {
              return (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    icon={<item.icon />}
                    onClick={() => toggleItem(item.label)}
                    data-state={isOpen ? 'open' : 'closed'}
                    isActive={isParentActive}
                    tooltip={item.label}
                  >
                    {item.label}
                    <ChevronDown className="ml-auto size-4 transition-transform group-data-[collapsible=icon]:hidden" />
                  </SidebarMenuButton>
                  {isOpen && (
                    <SidebarMenuSub>
                      {item.subItems.map(subItem => (
                        <SidebarMenuSubItem key={subItem.href}>
                           <SidebarMenuSubButton 
                              asChild
                              isActive={pathname === subItem.href}
                              icon={<subItem.icon />}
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
            }

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isPageActive}
                  icon={<item.icon />}
                  tooltip={item.label}
                >
                  <Link href={item.href!}>
                    {item.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}

          {user.role === 'Master Admin' && (
             <SidebarMenuItem>
                <SidebarMenuButton
                    icon={<Settings />}
                    onClick={() => toggleItem('Settings')}
                    data-state={openItems['Settings'] ? 'open' : 'closed'}
                    isActive={pathname.startsWith('/settings')}
                    tooltip="Settings"
                >
                    Settings
                    <ChevronDown className="ml-auto size-4 transition-transform group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
                {(openItems['Settings'] || pathname.startsWith('/settings')) && (
                    <SidebarMenuSub>
                        <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild icon={<Building2 />} isActive={pathname.startsWith('/settings/general')}>
                                <Link href="/settings/general">General</Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild icon={<Users />} isActive={pathname.startsWith('/settings/users')}>
                                <Link href="/settings/users">Users</Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild icon={<UserRoundCog />} isActive={pathname.startsWith('/settings/roles')}>
                                <Link href="/settings/roles">Roles &amp; Permissions</Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                         <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild icon={<Bell />} isActive={pathname.startsWith('/settings/notifications')}>
                                <Link href="/settings/notifications">Notifications</Link>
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

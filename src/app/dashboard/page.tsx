'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import OverviewStats from '@/components/dashboard/overview-stats';
import RecentActivity from '@/components/dashboard/recent-activity';
import UserManagement from '@/components/dashboard/user-management';
import MitraOrderApproval from '@/components/dashboard/mitra-order-approval';
import ProductionReport from '@/components/produksi/production-report';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText, Users } from 'lucide-react';


export default function DashboardPage() {
  return (
    <DashboardLayout pageTitle="Master Admin Dashboard">
      <div className="grid gap-8">
        <div id="overview-stats" data-section>
          <OverviewStats />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 grid gap-8">
            <div id="order-approval" data-section>
              <MitraOrderApproval />
            </div>
            <div id="production-report" data-section>
              <Card>
                <CardHeader className='flex-row items-center justify-between'>
                    <div>
                        <CardTitle>Laporan Produksi</CardTitle>
                        <CardDescription>Catatan produksi dan pembelian terbaru.</CardDescription>
                    </div>
                    <Button asChild size="sm" variant="outline">
                        <Link href="/produksi/reports">
                            Lihat Laporan <ArrowRight className="ml-2 h-4 w-4"/>
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <ProductionReport />
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="grid gap-8 auto-rows-min">
            <div id="recent-activity" data-section>
                <RecentActivity />
            </div>
            <div id="user-management" data-section>
              <Card>
                 <CardHeader className='flex-row items-center justify-between'>
                    <div>
                        <CardTitle>Manajemen Pengguna</CardTitle>
                        <CardDescription>Kelola pengguna sistem.</CardDescription>
                    </div>
                    <Button asChild size="sm" variant="outline">
                        <Link href="/settings/users">
                            <Users className="mr-2 h-4 w-4"/> Kelola
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <UserManagement />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

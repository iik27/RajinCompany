import { DashboardLayout } from '@/components/layout/dashboard-layout';
import OverviewStats from '@/components/dashboard/overview-stats';
import RecentActivity from '@/components/dashboard/recent-activity';
import UserManagement from '@/components/dashboard/user-management';
import MitraOrderApproval from '@/components/dashboard/mitra-order-approval';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';

export default function DashboardPage() {
  return (
    <DashboardLayout pageTitle="Master Admin Dashboard">
      <div className="grid gap-8">
        <OverviewStats />
        <MitraOrderApproval />
        <Separator />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
          <div>
            <UserManagement />
          </div>
        </div>
        <Separator />
        <ProductionReport />
      </div>
    </DashboardLayout>
  );
}

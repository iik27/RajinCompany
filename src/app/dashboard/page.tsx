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
        <div id="overview-stats" data-section>
          <OverviewStats />
        </div>
        <div id="order-approval" data-section>
          <MitraOrderApproval />
        </div>
        <Separator />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2" id="recent-activity" data-section>
            <RecentActivity />
          </div>
          <div id="user-management" data-section>
            <UserManagement />
          </div>
        </div>
        <Separator />
        <div id="production-report" data-section>
          <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import FutureOpenings from '@/components/bisdev/future-openings';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';

export default function TrainerPage() {
  return (
    <DashboardLayout pageTitle="Trainer Dashboard">
      <div className="grid gap-8">
        <h2 className="text-2xl font-semibold">Upcoming Openings for Training</h2>
        <FutureOpenings />
        <Separator />
        <h2 className="text-2xl font-semibold">Existing Outlet Data</h2>
        <FranchiseOutlets />
        <Separator />
        <ProductionReport />
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import FutureOpenings from '@/components/bisdev/future-openings';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';

export default function TrainerPage() {
  return (
    <DashboardLayout pageTitle="Trainer Dashboard">
      <div className="grid gap-8">
        <div id="upcoming-trainings" data-section>
            <h2 className="text-2xl font-semibold">Upcoming Openings for Training</h2>
            <FutureOpenings />
        </div>
        <Separator />
        <div id="existing-outlets" data-section>
            <h2 className="text-2xl font-semibold">Existing Outlet Data</h2>
            <FranchiseOutlets />
        </div>
        <Separator />
        <div id="production-report" data-section>
            <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

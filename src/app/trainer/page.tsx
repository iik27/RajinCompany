import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import PartnerPipeline from '@/components/bisdev/partner-pipeline';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function TrainerPage() {
  return (
    <DashboardLayout pageTitle="Trainer Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div id="upcoming-trainings" data-section>
              <h2 className="text-2xl font-semibold mb-4">Upcoming Openings for Training</h2>
              <PartnerPipeline />
          </div>
           <div id="funding-request" data-section>
              <FundingRequestForm />
            </div>
          <div id="production-report" data-section className="overflow-hidden">
              <ProductionReport />
          </div>
        </div>
        <div id="existing-outlets" data-section>
            <h2 className="text-2xl font-semibold mb-4">Existing Outlet Data</h2>
            <FranchiseOutlets />
        </div>
      </div>
    </DashboardLayout>
  );
}

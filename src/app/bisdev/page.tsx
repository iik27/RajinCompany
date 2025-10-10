import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DataAnalysisCharts from '@/components/bisdev/data-analysis-charts';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import FutureOpenings from '@/components/bisdev/future-openings';
import { Separator } from '@/components/ui/separator';
import AddOutletForm from '@/components/bisdev/add-outlet-form';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function BisdevPage() {
  return (
    <DashboardLayout pageTitle="Business Development Dashboard">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 grid gap-8">
          <div id="add-outlet" data-section>
            <AddOutletForm />
          </div>
          <div id="data-analysis" data-section>
            <DataAnalysisCharts />
          </div>
           <div id="franchise-outlets" data-section>
            <FranchiseOutlets />
          </div>
        </div>
        <div className="space-y-8">
          <div id="future-openings" data-section>
            <FutureOpenings />
          </div>
          <div id="funding-request" data-section>
            <FundingRequestForm />
          </div>
          <div id="production-report" data-section className="overflow-hidden">
            <ProductionReport />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

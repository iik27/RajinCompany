import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DataAnalysisCharts from '@/components/bisdev/data-analysis-charts';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import PartnerPipeline from '@/components/bisdev/partner-pipeline';
import AddOutletForm from '@/components/bisdev/add-outlet-form';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';
import OutletSalesAnalysis from '@/components/bisdev/outlet-sales-analysis';
import OutletRewards from '@/components/bisdev/outlet-rewards';
import MarketSurvey from '@/components/bisdev/market-survey';

export default function BisdevPage() {
  return (
    <DashboardLayout pageTitle="Business Development Dashboard">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 items-start">
        {/* Main Column */}
        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div id="add-outlet" data-section className="md:col-span-2">
            <AddOutletForm />
          </div>
          <div id="sales-analysis" data-section className="md:col-span-2">
            <OutletSalesAnalysis />
          </div>
          <div id="data-analysis" data-section>
            <DataAnalysisCharts />
          </div>
          <div id="franchise-outlets" data-section>
            <FranchiseOutlets />
          </div>
        </div>
        
        {/* Sidebar Column */}
        <div className="space-y-8">
          <div id="partner-pipeline" data-section>
            <PartnerPipeline />
          </div>
          <div id="outlet-rewards" data-section>
            <OutletRewards />
          </div>
           <div id="market-survey" data-section>
            <MarketSurvey />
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

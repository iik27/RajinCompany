import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DataAnalysisCharts from '@/components/bisdev/data-analysis-charts';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import FutureOpenings from '@/components/bisdev/future-openings';
import { Separator } from '@/components/ui/separator';
import AddOutletForm from '@/components/bisdev/add-outlet-form';
import ProductionReport from '@/components/produksi/production-report';

export default function BisdevPage() {
  return (
    <DashboardLayout pageTitle="Business Development Dashboard">
      <div className="grid gap-8">
        <AddOutletForm />
        <Separator />
        <DataAnalysisCharts />
        <Separator />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FranchiseOutlets />
          <FutureOpenings />
        </div>
        <Separator />
        <ProductionReport />
      </div>
    </DashboardLayout>
  );
}

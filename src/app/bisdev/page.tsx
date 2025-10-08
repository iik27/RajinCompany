import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DataAnalysisCharts from '@/components/bisdev/data-analysis-charts';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import FutureOpenings from '@/components/bisdev/future-openings';
import { Separator } from '@/components/ui/separator';
import PreOrderForm from '@/components/mitra/pre-order-form';
import OrderHistory from '@/components/mitra/order-history';

export default function BisdevPage() {
  return (
    <DashboardLayout pageTitle="Business Development Dashboard">
      <div className="grid gap-8">
        <DataAnalysisCharts />
        <Separator />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FranchiseOutlets />
          <FutureOpenings />
        </div>
        <Separator />
        <div>
          <h2 className="text-2xl font-semibold mb-4">Mitra Pre-Order Management</h2>
          <div className="grid gap-8">
            <PreOrderForm />
            <OrderHistory />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

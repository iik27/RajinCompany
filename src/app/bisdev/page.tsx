import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DataAnalysisCharts from '@/components/bisdev/data-analysis-charts';
import OverviewStats from '@/components/dashboard/overview-stats'; // Re-using for consistency

export default function BisdevPage() {
  return (
    <DashboardLayout pageTitle="Business Development Dashboard">
      <div className="grid gap-8">
        <OverviewStats />
        <DataAnalysisCharts />
      </div>
    </DashboardLayout>
  );
}

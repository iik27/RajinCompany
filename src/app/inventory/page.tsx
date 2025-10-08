import { DashboardLayout } from '@/components/layout/dashboard-layout';
import ProductionReport from '@/components/produksi/production-report';
import RecommendationClient from '@/components/inventory/recommendation-client';
import { Separator } from '@/components/ui/separator';

export default function InventoryPage() {
  return (
    <DashboardLayout pageTitle="Predictive Stock Recommendations">
        <RecommendationClient />
        <Separator />
        <ProductionReport />
    </DashboardLayout>
  );
}

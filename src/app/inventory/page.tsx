import { DashboardLayout } from '@/components/layout/dashboard-layout';
import RecommendationClient from '@/components/inventory/recommendation-client';

export default function InventoryPage() {
  return (
    <DashboardLayout pageTitle="Predictive Stock Recommendations">
        <RecommendationClient />
    </DashboardLayout>
  );
}

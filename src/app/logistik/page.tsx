import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DeliveryList from '@/components/logistik/delivery-list';

export default function LogistikPage() {
  return (
    <DashboardLayout pageTitle="Logistik Dashboard">
      <div className="grid gap-8">
        <DeliveryList />
      </div>
    </DashboardLayout>
  );
}

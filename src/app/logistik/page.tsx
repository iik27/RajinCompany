import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DeliveryList from '@/components/logistik/delivery-list';
import ProductionReport from '@/components/produksi/production-report';
import { Separator } from '@/components/ui/separator';

export default function LogistikPage() {
  return (
    <DashboardLayout pageTitle="Logistik Dashboard">
      <div className="grid gap-8">
        <div id="delivery-list" data-section>
          <DeliveryList />
        </div>
        <Separator />
        <div id="production-report" data-section>
          <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DeliveryList from '@/components/logistik/delivery-list';
import ProductionReport from '@/components/produksi/production-report';
import { Separator } from '@/components/ui/separator';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function LogistikPage() {
  return (
    <DashboardLayout pageTitle="Logistik Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div id="delivery-list" data-section className="lg:col-span-2">
          <DeliveryList />
        </div>
        <div className="space-y-8">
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

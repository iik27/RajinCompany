import { DashboardLayout } from '@/components/layout/dashboard-layout';
import MaterialPurchaseForm from '@/components/produksi/material-purchase-form';
import ProductionOutputForm from '@/components/produksi/production-output-form';
import IncomingOrders from '@/components/produksi/incoming-orders';
import SupplierList from '@/components/produksi/supplier-list';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function ProduksiPage() {
  return (
    <DashboardLayout pageTitle="Produksi Dashboard">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 grid gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div id="material-purchase" data-section>
              <MaterialPurchaseForm />
            </div>
            <div id="production-output" data-section>
              <ProductionOutputForm />
            </div>
          </div>
          <div id="incoming-orders" data-section>
            <IncomingOrders />
          </div>
          <div id="production-report" data-section className="overflow-hidden">
            <ProductionReport />
          </div>
        </div>
        <div className="space-y-8">
            <div id="supplier-list" data-section>
              <SupplierList />
            </div>
            <div id="funding-request" data-section>
              <FundingRequestForm />
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

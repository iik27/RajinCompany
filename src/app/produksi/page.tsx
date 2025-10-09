import { DashboardLayout } from '@/components/layout/dashboard-layout';
import MaterialPurchaseForm from '@/components/produksi/material-purchase-form';
import ProductionOutputForm from '@/components/produksi/production-output-form';
import IncomingOrders from '@/components/produksi/incoming-orders';
import SupplierList from '@/components/produksi/supplier-list';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';

export default function ProduksiPage() {
  return (
    <DashboardLayout pageTitle="Produksi Dashboard">
      <div className="grid gap-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div id="material-purchase" data-section>
              <MaterialPurchaseForm />
            </div>
            <div id="production-output" data-section>
              <ProductionOutputForm />
            </div>
        </div>
        <Separator />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div id="incoming-orders" data-section>
            <IncomingOrders />
          </div>
          <div id="supplier-list" data-section>
            <SupplierList />
          </div>
        </div>
        <Separator />
        <div id="production-report" data-section>
          <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

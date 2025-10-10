import { DashboardLayout } from '@/components/layout/dashboard-layout';
import MaterialPurchaseForm from '@/components/produksi/material-purchase-form';
import ProductionOutputForm from '@/components/produksi/production-output-form';
import ProductionTracking from '@/components/produksi/incoming-orders';
import SupplierList from '@/components/produksi/supplier-list';
import FundingRequestForm from '@/components/shared/funding-request-form';
import ProductionPlanGenerator from '@/components/produksi/production-plan-generator';
import MachineRepairForm from '@/components/produksi/machine-repair-form';

export default function ProduksiPage() {
  return (
    <DashboardLayout pageTitle="Produksi Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div className="lg:col-span-1 xl:col-span-2 space-y-8">
            <div id="production-output" data-section>
              <ProductionOutputForm />
            </div>
             <div id="material-purchase" data-section>
              <MaterialPurchaseForm />
            </div>
        </div>
        <div className="lg:col-span-2 xl:col-span-2 space-y-8">
          <div id="production-plan" data-section>
            <ProductionPlanGenerator />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div id="supplier-list" data-section>
              <SupplierList />
            </div>
            <div className="space-y-8">
                <div id="machine-repair" data-section>
                    <MachineRepairForm />
                </div>
                <div id="funding-request" data-section>
                    <FundingRequestForm />
                </div>
            </div>
          </div>
        </div>
        <div id="production-monitoring" data-section className="lg:col-span-3 xl:col-span-4">
          <ProductionTracking />
        </div>
      </div>
    </DashboardLayout>
  );
}

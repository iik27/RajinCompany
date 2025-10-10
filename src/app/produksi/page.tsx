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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Kolom Kiri (Lebih Lebar) */}
        <div className="lg:col-span-2 grid gap-8">
          <div id="production-monitoring" data-section>
            <ProductionTracking />
          </div>
          <div id="production-plan" data-section>
            <ProductionPlanGenerator />
          </div>
           <div id="supplier-list" data-section>
            <SupplierList />
          </div>
        </div>
        
        {/* Kolom Kanan (Lebih Ramping) */}
        <div className="space-y-8">
          <div id="production-output" data-section>
            <ProductionOutputForm />
          </div>
          <div id="material-purchase" data-section>
            <MaterialPurchaseForm />
          </div>
          <div id="machine-repair" data-section>
              <MachineRepairForm />
          </div>
          <div id="funding-request" data-section>
              <FundingRequestForm />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import MaterialPurchaseForm from '@/components/produksi/material-purchase-form';
import ProductionOutputForm from '@/components/produksi/production-output-form';
import ProductionReport from '@/components/produksi/production-report';
import { Separator } from '@/components/ui/separator';

export default function ProduksiPage() {
  return (
    <DashboardLayout pageTitle="Produksi Dashboard">
      <div className="grid gap-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <MaterialPurchaseForm />
            <ProductionOutputForm />
        </div>
        <Separator />
        <ProductionReport />
      </div>
    </DashboardLayout>
  );
}

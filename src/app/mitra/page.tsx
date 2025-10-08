import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PreOrderForm from '@/components/mitra/pre-order-form';
import OrderHistory from '@/components/mitra/order-history';
import { Separator } from '@/components/ui/separator';

export default function MitraPage() {
  return (
    <DashboardLayout pageTitle="Mitra Pre-Order">
      <div className="grid gap-8">
        <PreOrderForm />
        <Separator />
        <OrderHistory />
      </div>
    </DashboardLayout>
  );
}

'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PreOrderForm from '@/components/mitra/pre-order-form';
import OrderHistory from '@/components/mitra/order-history';

export default function MitraPage() {
  return (
    <DashboardLayout pageTitle="Mitra Pre-Order">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        <div className="xl:col-span-2">
          <PreOrderForm />
        </div>
        <div>
          <OrderHistory />
        </div>
      </div>
    </DashboardLayout>
  );
}

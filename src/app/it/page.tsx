import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PosMenuManagement from '@/components/it/pos-menu-management';
import PosEmployeeManagement from '@/components/it/pos-employee-management';
import PosVoucherManagement from '@/components/it/pos-voucher-management';
import PosPaymentManagement from '@/components/it/pos-payment-management';

export default function ITPage() {
  return (
    <DashboardLayout pageTitle="IT - POS Management">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div id="menu-management" data-section className="lg:col-span-2">
          <PosMenuManagement />
        </div>
        <div className="space-y-8">
          <div id="employee-management" data-section>
            <PosEmployeeManagement />
          </div>
          <div id="voucher-management" data-section>
            <PosVoucherManagement />
          </div>
          <div id="payment-management" data-section>
            <PosPaymentManagement />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

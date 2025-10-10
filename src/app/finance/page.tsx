import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FinancialSummary from '@/components/finance/financial-summary';
import BudgetTracking from '@/components/finance/budget-tracking';
import TransactionHistory from '@/components/finance/transaction-history';
import FundingRequests from '@/components/finance/funding-requests';

export default function FinancePage() {
  return (
    <DashboardLayout pageTitle="Finance Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
          <FinancialSummary />
        </div>
        <div className="lg:col-span-2">
            <FundingRequests />
        </div>
        <div className="grid gap-8">
            <BudgetTracking />
        </div>
        <div className="lg:col-span-3">
          <TransactionHistory />
        </div>
      </div>
    </DashboardLayout>
  );
}

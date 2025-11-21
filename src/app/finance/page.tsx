'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FinancialSummary from '@/components/finance/financial-summary';
import BudgetTracking from '@/components/finance/budget-tracking';
import TransactionHistory from '@/components/finance/transaction-history';
import FundingRequests from '@/components/finance/funding-requests';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Edit } from 'lucide-react';


export default function FinancePage() {
  return (
    <DashboardLayout pageTitle="Finance Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-3" id="financial-summary" data-section>
          <FinancialSummary />
        </div>
        <div className="lg:col-span-2 space-y-8">
            <div id="funding-requests" data-section>
                <Card>
                    <CardHeader className="flex-row justify-between items-center">
                        <div>
                            <CardTitle>Permintaan Dana</CardTitle>
                            <CardDescription>Tinjau permintaan dana dari divisi lain.</CardDescription>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/finance/funding-requests">
                                Lihat Semua <ArrowRight className="ml-2 h-4 w-4"/>
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <FundingRequests />
                    </CardContent>
                </Card>
            </div>
            <div id="transaction-history" data-section>
              <Card>
                <CardHeader className="flex-row justify-between items-center">
                    <div>
                        <CardTitle>Riwayat Transaksi</CardTitle>
                        <CardDescription>Catatan semua dana masuk dan keluar.</CardDescription>
                    </div>
                    <Button asChild variant="outline" size="sm">
                        <Link href="/finance/transactions">
                            Lihat Semua <ArrowRight className="ml-2 h-4 w-4"/>
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <TransactionHistory />
                </CardContent>
              </Card>
            </div>
        </div>
        <div className="space-y-8">
            <div id="budget-tracking" data-section>
                <Card>
                    <CardHeader className="flex-row justify-between items-center">
                        <div>
                            <CardTitle>Kontrol Anggaran</CardTitle>
                            <CardDescription>Anggaran vs pengeluaran aktual.</CardDescription>
                        </div>
                         <Button asChild variant="outline" size="sm">
                            <Link href="/finance/budgeting">
                                Kelola <ArrowRight className="ml-2 h-4 w-4"/>
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <BudgetTracking />
                    </CardContent>
                </Card>
            </div>
            <div id="record-transaction" data-section>
                <Card>
                    <CardHeader>
                        <CardTitle>Catat Transaksi Baru</CardTitle>
                        <CardDescription>Catat pemasukan atau pengeluaran manual.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Gunakan formulir untuk mencatat transaksi seperti pembayaran gaji, tagihan, atau pendapatan non-PO.</p>
                        <Button asChild className="w-full">
                           <Link href="/finance/record-transaction">
                            <Edit className="mr-2 h-4 w-4" />
                            Buka Formulir
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

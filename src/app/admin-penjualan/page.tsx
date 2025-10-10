import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PreOrderForm from '@/components/mitra/pre-order-form';
import OrderHistory from '@/components/mitra/order-history';
import { Separator } from '@/components/ui/separator';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function AdminPenjualanPage() {
  return (
    <DashboardLayout pageTitle="Admin Penjualan Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div id="pre-order" data-section className="lg:col-span-2">
          <PreOrderForm />
        </div>
        <div className="space-y-8">
            <div id="document-printing" data-section>
                <Card>
                    <CardHeader>
                        <CardTitle>Cetak Dokumen</CardTitle>
                        <CardDescription>Buat dan cetak invoice atau surat jalan.</CardDescription>
                    </CardHeader>
                    <CardContent className='flex flex-col gap-4'>
                        <Button variant="outline">
                            <FileText className='mr-2 h-4 w-4' />
                            Buat Invoice
                        </Button>
                         <Button variant="outline">
                            <FileText className='mr-2 h-4 w-4' />
                            Buat Surat Jalan
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div id="funding-request" data-section>
                <FundingRequestForm />
            </div>
            <div id="production-report" data-section className="overflow-hidden">
                <ProductionReport />
            </div>
        </div>
        <div id="order-history" data-section className="lg:col-span-3">
          <OrderHistory />
        </div>
      </div>
    </DashboardLayout>
  );
}

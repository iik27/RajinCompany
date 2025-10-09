import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PreOrderForm from '@/components/mitra/pre-order-form';
import OrderHistory from '@/components/mitra/order-history';
import { Separator } from '@/components/ui/separator';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import ProductionReport from '@/components/produksi/production-report';

export default function AdminPenjualanPage() {
  return (
    <DashboardLayout pageTitle="Admin Penjualan Dashboard">
      <div className="grid gap-8">
        <div id="pre-order" data-section>
          <PreOrderForm />
        </div>
        <Separator />
        <div id="order-history" data-section>
          <OrderHistory />
        </div>
        <Separator />
        <Card id="document-printing" data-section>
            <CardHeader>
                <CardTitle>Cetak Dokumen</CardTitle>
                <CardDescription>Buat dan cetak invoice atau surat jalan untuk pengiriman.</CardDescription>
            </CardHeader>
            <CardContent className='flex gap-4'>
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
        <Separator />
        <div id="production-report" data-section>
          <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

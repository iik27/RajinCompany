'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PreOrderForm from '@/components/mitra/pre-order-form';
import OrderHistory from '@/components/mitra/order-history';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import Link from 'next/link';

export default function AdminPenjualanPage() {
  return (
    <DashboardLayout pageTitle="Admin Penjualan Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        <div id="pre-order" data-section className="lg:col-span-3">
            <Card>
                <CardHeader>
                    <CardTitle>Buat Pre-Order Baru</CardTitle>
                    <CardDescription>Buat pre-order untuk mitra atau pelanggan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">Gunakan formulir ini untuk membuat pesanan baru atas nama mitra. Untuk melihat riwayat pesanan, buka halaman Order History.</p>
                     <Button asChild>
                        <Link href="/admin-penjualan/pre-order/new">Buat Pre-Order</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>

        <div id="order-history" data-section className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Riwayat Order</h2>
            <OrderHistory />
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
                 {/* FundingRequestForm is now on its own page */}
            </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

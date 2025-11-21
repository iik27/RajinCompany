'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PreOrderForm from '@/components/mitra/pre-order-form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, History, DollarSign, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminPenjualanPage() {
  return (
    <DashboardLayout pageTitle="Admin Penjualan Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        <div id="pre-order" data-section className="lg:col-span-2">
            <PreOrderForm />
        </div>
        
        <div className="space-y-8">
            <div id="order-history" data-section>
                 <Card>
                    <CardHeader>
                        <CardTitle>Riwayat Order</CardTitle>
                        <CardDescription>Lihat semua pesanan yang telah dibuat.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-sm text-muted-foreground mb-4">Akses catatan lengkap semua pre-order yang sudah diproses atau dibatalkan.</p>
                        <Button asChild className="w-full">
                           <Link href="/admin-penjualan/orders">
                            <History className="mr-2 h-4 w-4" />
                            Lihat Riwayat Order
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div id="funding-request" data-section>
                 <Card>
                    <CardHeader>
                        <CardTitle>Ajukan Dana</CardTitle>
                        <CardDescription>Kirim permintaan dana ke divisi Keuangan.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-sm text-muted-foreground mb-4">Butuh dana operasional? Ajukan di halaman khusus.</p>
                        <Button asChild className="w-full">
                           <Link href="/admin-penjualan/funding-request">
                            <DollarSign className="mr-2 h-4 w-4" />
                            Ajukan Permintaan Dana
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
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
        </div>

      </div>
    </DashboardLayout>
  );
}

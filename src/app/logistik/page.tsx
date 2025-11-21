'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import ProductionReport from '@/components/produksi/production-report';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Truck } from 'lucide-react';


export default function LogistikPage() {
  return (
    <DashboardLayout pageTitle="Logistik Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div id="shipping-queue" data-section className="lg:col-span-2">
           <Card>
                <CardHeader>
                    <CardTitle>Antrian untuk Pengiriman</CardTitle>
                    <CardDescription>Barang jadi yang telah selesai produksi dan siap untuk dikirim.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ProductionReport />
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
            <div id="delivery-management" data-section>
                 <Card>
                    <CardHeader>
                        <CardTitle>Manajemen Pengiriman</CardTitle>
                        <CardDescription>Lacak semua pengiriman keluar.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-sm text-muted-foreground mb-4">Lihat riwayat dan status semua pengiriman pada halaman terpisah.</p>
                        <Button asChild className="w-full">
                           <Link href="/logistik/deliveries">
                            <Truck className="mr-2 h-4 w-4" />
                            Lihat Semua Pengiriman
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
                        <p className="text-sm text-muted-foreground mb-4">Butuh dana untuk operasional logistik? Ajukan di halaman khusus.</p>
                        <Button asChild>
                           <Link href="/logistik/funding-request">Ajukan Permintaan Dana</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

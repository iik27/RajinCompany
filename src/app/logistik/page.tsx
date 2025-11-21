'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import DeliveryList from '@/components/logistik/delivery-list';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';


export default function LogistikPage() {
  return (
    <DashboardLayout pageTitle="Logistik Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div id="delivery-list" data-section className="lg:col-span-2">
           <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Manajemen Pengiriman</CardTitle>
                        <CardDescription>Lacak dan kelola semua pengiriman keluar.</CardDescription>
                    </div>
                    <Button asChild size="sm" variant="outline">
                        <Link href="/logistik/deliveries">
                            Lihat Semua <ArrowRight className="ml-2 h-4 w-4"/>
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <DeliveryList />
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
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
            <div id="production-report" data-section>
                <Card>
                    <CardHeader>
                        <CardTitle>Laporan Produksi</CardTitle>
                        <CardDescription>Lihat status barang yang siap untuk dikirim.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ProductionReport />
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

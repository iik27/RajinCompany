
'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import ProductionReport from '@/components/produksi/production-report';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, PackageSearch } from 'lucide-react';

export default function QualityControlPage() {
  return (
    <DashboardLayout pageTitle="Quality Control Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div id="product-inspection" data-section className="lg:col-span-2">
          <Card>
            <CardHeader className='flex-row items-center justify-between'>
              <div>
                <CardTitle>Inspeksi Produk</CardTitle>
                <CardDescription>Lakukan pengecekan kualitas pada batch produksi.</CardDescription>
              </div>
              <Button asChild variant='outline' size='sm'>
                <Link href="/quality-control/inspections">
                  <PackageSearch className="mr-2 h-4 w-4" />
                  Mulai Inspeksi
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <ProductionReport />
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
                        <p className="text-sm text-muted-foreground mb-4">Butuh dana untuk operasional QC? Ajukan di halaman khusus.</p>
                        <Button asChild>
                           <Link href="/quality-control/funding-request">Ajukan Permintaan Dana</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div id="production-report" data-section className="overflow-hidden">
                <Card>
                    <CardHeader>
                        <CardTitle>Laporan Produksi</CardTitle>
                        <CardDescription>Lihat batch yang siap untuk inspeksi.</CardDescription>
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

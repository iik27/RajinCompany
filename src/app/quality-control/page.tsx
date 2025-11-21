
'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import ProductionTracking from '@/components/produksi/production-tracking';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, PackageSearch, DollarSign } from 'lucide-react';

export default function QualityControlPage() {
  return (
    <DashboardLayout pageTitle="Quality Control Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div id="product-inspection" data-section className="lg:col-span-2">
          <Card>
            <CardHeader className='flex-row items-center justify-between'>
              <div>
                <CardTitle>Daftar Tunggu Inspeksi</CardTitle>
                <CardDescription>Lakukan pengecekan kualitas pada batch produksi yang telah selesai.</CardDescription>
              </div>
              <Button asChild variant='outline' size='sm'>
                <Link href="/quality-control/inspections">
                  <PackageSearch className="mr-2 h-4 w-4" />
                  Lihat Semua Batch
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <ProductionTracking />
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
                        <Button asChild className="w-full">
                           <Link href="/quality-control/funding-request">
                            <DollarSign className="mr-2 h-4 w-4" />
                            Ajukan Permintaan Dana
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

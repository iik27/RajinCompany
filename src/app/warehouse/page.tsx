'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PartnerPipeline from '@/components/bisdev/partner-pipeline';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import ProductionReport from '@/components/produksi/production-report';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Calendar, DollarSign, PackageSearch } from 'lucide-react';

export default function WarehousePage() {
  return (
    <DashboardLayout pageTitle="Warehouse Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="space-y-8 lg:col-span-2">
            <div id="inventory-status" data-section>
                <Card>
                  <CardHeader>
                    <CardTitle>Status Inventaris</CardTitle>
                    <CardDescription>Level stok terkini di gudang pusat.</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <Button asChild>
                        <Link href="/warehouse/inventory">
                           <PackageSearch className="mr-2 h-4 w-4" /> Cek Inventaris
                        </Link>
                    </Button>
                  </CardContent>
                </Card>
            </div>
            <div id="production-report" data-section>
                <Card>
                    <CardHeader>
                        <CardTitle>Laporan Produksi Terbaru</CardTitle>
                        <CardDescription>Monitor barang jadi yang masuk ke gudang.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ProductionReport />
                    </CardContent>
                </Card>
            </div>
        </div>

        <div className="grid gap-8 auto-rows-min">
          <div id="openings-schedule" data-section>
             <Card>
                <CardHeader>
                    <CardTitle>Jadwal Outlet Baru</CardTitle>
                    <CardDescription>Jadwal persiapan equipment untuk outlet baru.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/warehouse/openings">
                           <Calendar className="mr-2 h-4 w-4" /> Lihat Jadwal
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="funding-request" data-section>
            <Card>
                <CardHeader>
                    <CardTitle>Ajukan Dana</CardTitle>
                    <CardDescription>Kirim permintaan dana operasional gudang.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/warehouse/funding-request">
                            <DollarSign className="mr-2 h-4 w-4" /> Ajukan Dana
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="upcoming-openings" data-section>
            <Card>
              <CardHeader>
                <CardTitle>Prospek Outlet</CardTitle>
                <CardDescription>Progres calon mitra yang akan buka.</CardDescription>
              </CardHeader>
              <CardContent>
                <PartnerPipeline />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

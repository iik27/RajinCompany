'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import ProductionTracking from '@/components/produksi/incoming-orders';
import SupplierList from '@/components/produksi/supplier-list';
import ProductionPlanGenerator from '@/components/produksi/production-plan-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Wrench, Boxes, Truck, Users } from 'lucide-react';


export default function ProduksiPage() {
  return (
    <DashboardLayout pageTitle="Produksi Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Kolom Kiri (Lebih Lebar) */}
        <div className="lg:col-span-2 grid gap-8">
          <div id="production-monitoring" data-section>
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Monitoring Produksi</CardTitle>
                        <CardDescription>Lacak status real-time dari batch produksi.</CardDescription>
                    </div>
                     <Button asChild size="sm" variant="outline">
                        <Link href="/produksi/monitoring">
                           <Boxes className="mr-2 h-4 w-4" /> Lihat Semua
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <ProductionTracking />
                </CardContent>
            </Card>
          </div>
          <div id="production-plan" data-section>
            <ProductionPlanGenerator />
          </div>
           <div id="supplier-list" data-section>
            <Card>
                 <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Daftar Supplier</CardTitle>
                        <CardDescription>Kelola supplier bahan baku Anda.</CardDescription>
                    </div>
                     <Button asChild size="sm" variant="outline">
                        <Link href="/produksi/suppliers">
                           <Users className="mr-2 h-4 w-4" /> Kelola Supplier
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <SupplierList />
                </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Kolom Kanan (Lebih Ramping) */}
        <div className="space-y-8">
          <div id="production-output" data-section>
            <Card>
                <CardHeader>
                    <CardTitle>Catat Output Produksi</CardTitle>
                    <CardDescription>Log produk jadi baru dengan batch dan kadaluarsa.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/produksi/record-output">
                           <Boxes className="mr-2 h-4 w-4" /> Catat Output
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="material-purchase" data-section>
             <Card>
                <CardHeader>
                    <CardTitle>Catat Pembelian Bahan</CardTitle>
                    <CardDescription>Log bahan baku baru yang masuk.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/produksi/record-purchase">
                           <Truck className="mr-2 h-4 w-4" /> Catat Pembelian
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="machine-repair" data-section>
              <Card>
                <CardHeader>
                    <CardTitle>Permintaan Perbaikan Mesin</CardTitle>
                    <CardDescription>Laporkan masalah pada mesin produksi.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/produksi/request-repair">
                           <Wrench className="mr-2 h-4 w-4" /> Buat Tiket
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
                        <Button asChild className="w-full">
                           <Link href="/produksi/funding-request">Ajukan Permintaan Dana</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

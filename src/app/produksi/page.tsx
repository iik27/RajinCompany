'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import ProductionTracking from '@/components/produksi/production-tracking';
import SupplierList from '@/components/produksi/supplier-list';
import ProductionPlanGenerator from '@/components/produksi/production-plan-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Boxes, DollarSign, Truck, Users, Wrench } from 'lucide-react';
import ProductionOutputForm from '@/components/produksi/production-output-form';
import MaterialPurchaseForm from '@/components/produksi/material-purchase-form';
import MachineRepairForm from '@/components/produksi/machine-repair-form';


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
                        <CardDescription>Lacak status real-time dari semua batch produksi.</CardDescription>
                    </div>
                     <Button asChild size="sm" variant="outline">
                        <Link href="/produksi/monitoring">
                           <Boxes className="mr-2 h-4 w-4" /> Lihat Semua Batch
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <ProductionTracking />
                </CardContent>
            </Card>
          </div>
           <div id="production-output" data-section>
            <ProductionOutputForm />
          </div>
           <div id="material-purchase" data-section>
            <MaterialPurchaseForm />
          </div>
          <div id="production-plan" data-section>
            <ProductionPlanGenerator />
          </div>
        </div>
        
        {/* Kolom Kanan (Lebih Ramping) */}
        <div className="space-y-8">
           <div id="supplier-list" data-section>
            <Card>
                 <CardHeader>
                    <CardTitle>Daftar Supplier</CardTitle>
                    <CardDescription>Kelola supplier bahan baku.</CardDescription>
                 </CardHeader>
                <CardContent>
                    <SupplierList />
                </CardContent>
            </Card>
          </div>
           <div id="machine-repair" data-section>
              <MachineRepairForm />
          </div>
           <div id="funding-request" data-section>
                 <Card>
                    <CardHeader>
                        <CardTitle>Ajukan Dana</CardTitle>
                        <CardDescription>Kirim permintaan dana ke divisi Keuangan.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-sm text-muted-foreground mb-4">Gunakan formulir pada halaman terpisah untuk mengajukan dana.</p>
                        <Button asChild className="w-full">
                           <Link href="/produksi/funding-request">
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

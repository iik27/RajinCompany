'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PosMenuManagement from '@/components/it/pos-menu-management';
import PosEmployeeManagement from '@/components/it/pos-employee-management';
import PosVoucherManagement from '@/components/it/pos-voucher-management';
import PosPaymentManagement from '@/components/it/pos-payment-management';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Building, BookOpenCheck } from 'lucide-react';


export default function ITPage() {
  return (
    <DashboardLayout pageTitle="IT - POS Management">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div id="menu-management" data-section className="lg:col-span-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Manajemen Menu</CardTitle>
                <CardDescription>Kelola produk yang tersedia di sistem POS.</CardDescription>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href="/it/menu">
                    Kelola Menu <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
                <PosMenuManagement />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-8">
           <div id="outlet-management" data-section>
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Manajemen Outlet</CardTitle>
                        <CardDescription>Kelola koneksi outlet ke sistem POS.</CardDescription>
                    </div>
                     <Button asChild size="sm" variant="outline">
                        <Link href="/it/outlets">
                           <Building className="mr-2 h-4 w-4" /> Kelola
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Tambah atau edit outlet yang terhubung ke sistem kasir pusat.</p>
                </CardContent>
            </Card>
          </div>
          <div id="kasir-training" data-section>
              <Card>
                <CardHeader>
                    <CardTitle>Mode Latihan Kasir</CardTitle>
                    <CardDescription>Simulasikan penggunaan POS untuk training atau testing.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/it/kasir-training">
                           <BookOpenCheck className="mr-2 h-4 w-4" /> Mulai Latihan
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="employee-management" data-section>
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Karyawan POS</CardTitle>
                        <CardDescription>Kelola akses karyawan ke POS.</CardDescription>
                    </div>
                     <Button asChild size="sm" variant="outline">
                        <Link href="/it/employees">
                           Kelola <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <PosEmployeeManagement />
                </CardContent>
            </Card>
          </div>
          <div id="voucher-management" data-section>
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Voucher & Promosi</CardTitle>
                        <CardDescription>Kelola voucher diskon.</CardDescription>
                    </div>
                     <Button asChild size="sm" variant="outline">
                        <Link href="/it/vouchers">
                           Kelola <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <PosVoucherManagement />
                </CardContent>
            </Card>
          </div>
          <div id="payment-management" data-section>
            <Card>
                <CardHeader>
                    <CardTitle>Konfigurasi Pembayaran</CardTitle>
                    <CardDescription>Aktif/nonaktifkan metode pembayaran.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PosPaymentManagement />
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

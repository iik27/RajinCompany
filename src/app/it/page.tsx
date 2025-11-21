'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Building, BookOpenCheck, ClipboardList, Users, TicketPercent, CreditCard } from 'lucide-react';


export default function ITPage() {
  return (
    <DashboardLayout pageTitle="IT - POS Management">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Manajemen Menu</CardTitle>
                <CardDescription>Kelola produk di sistem POS.</CardDescription>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href="/it/menu">
                    <ClipboardList className="mr-2 h-4 w-4" /> Kelola
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">Tambah, edit, atau nonaktifkan item menu yang tersedia di semua outlet.</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Manajemen Outlet</CardTitle>
                    <CardDescription>Kelola koneksi outlet ke POS.</CardDescription>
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
           <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Karyawan POS</CardTitle>
                    <CardDescription>Kelola akses karyawan ke POS.</CardDescription>
                </div>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/it/employees">
                        <Users className="mr-2 h-4 w-4" /> Kelola
                    </Link>
                </Button>
            </CardHeader>
             <CardContent>
                <p className="text-sm text-muted-foreground">Atur akun dan PIN untuk kasir dan supervisor di setiap outlet.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Voucher & Promosi</CardTitle>
                    <CardDescription>Kelola voucher diskon.</CardDescription>
                </div>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/it/vouchers">
                        <TicketPercent className="mr-2 h-4 w-4" /> Kelola
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">Buat dan kelola kode voucher atau promosi yang berlaku di POS.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Konfigurasi Pembayaran</CardTitle>
                    <CardDescription>Aktifkan metode pembayaran.</CardDescription>
                </div>
                 <Button asChild size="sm" variant="outline">
                    <Link href="/it/payments">
                        <CreditCard className="mr-2 h-4 w-4" /> Kelola
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">Aktif/nonaktifkan metode pembayaran seperti QRIS, debit, atau kredit.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle>Mode Latihan Kasir</CardTitle>
                <CardDescription>Simulasikan penggunaan POS.</CardDescription>
            </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Gunakan mode ini untuk training karyawan baru tanpa mempengaruhi data penjualan riil.</p>
                <Button asChild className='w-full'>
                    <Link href="/it/kasir-training">
                        <BookOpenCheck className="mr-2 h-4 w-4" /> Mulai Latihan
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

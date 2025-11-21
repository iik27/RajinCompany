'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import PartnerPipeline from '@/components/bisdev/partner-pipeline';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Building, Calendar, DollarSign, BookOpenCheck } from 'lucide-react';

export default function TrainerPage() {
  return (
    <DashboardLayout pageTitle="Trainer Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div id="upcoming-trainings" data-section>
            <Card>
              <CardHeader>
                <CardTitle>Prospek Outlet Baru untuk Training</CardTitle>
                <CardDescription>Calon mitra yang mendekati tahap pembukaan.</CardDescription>
              </CardHeader>
              <CardContent>
                <PartnerPipeline />
              </CardContent>
            </Card>
          </div>
          <div id="existing-outlets" data-section>
            <Card>
              <CardHeader>
                <CardTitle>Data Outlet Aktif</CardTitle>
                <CardDescription>Akses data semua outlet yang sudah berjalan.</CardDescription>
              </CardHeader>
              <CardContent>
                <FranchiseOutlets />
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="space-y-8">
           <div id="schedule-card" data-section>
              <Card>
                <CardHeader>
                    <CardTitle>Jadwal Training</CardTitle>
                    <CardDescription>Lihat dan kelola jadwal training Anda.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/trainer/trainings">
                           <Calendar className="mr-2 h-4 w-4" /> Lihat Jadwal
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="training-mode" data-section>
              <Card>
                <CardHeader>
                    <CardTitle>Mode Latihan Kasir</CardTitle>
                    <CardDescription>Simulasikan penggunaan POS untuk training.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/trainer/kasir-training">
                           <BookOpenCheck className="mr-2 h-4 w-4" /> Mulai Latihan
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="outlet-data-card" data-section>
              <Card>
                <CardHeader>
                    <CardTitle>Akses Data Outlet</CardTitle>
                    <CardDescription>Lihat detail semua outlet yang ada.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <Button asChild className='w-full'>
                        <Link href="/trainer/outlets">
                           <Building className="mr-2 h-4 w-4" /> Lihat Data Outlet
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
          <div id="funding-request" data-section>
            <Card>
              <CardHeader>
                <CardTitle>Ajukan Dana</CardTitle>
                <CardDescription>Kirim permintaan dana untuk kebutuhan training.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href="/trainer/funding-request">
                    <DollarSign className="mr-2 h-4 w-4" /> Ajukan Dana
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

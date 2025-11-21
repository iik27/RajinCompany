'use client';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FranchiseOutlets from '@/components/bisdev/franchise-outlets';
import PartnerPipeline from '@/components/bisdev/partner-pipeline';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Users, BarChart, Trophy, FileSearch, ArrowRight, TrendingUp, FileSignature } from 'lucide-react';
import OutletSalesAnalysis from '@/components/bisdev/outlet-sales-analysis';
import OutletRewards from '@/components/bisdev/outlet-rewards';


export default function BisdevPage() {
  return (
    <DashboardLayout pageTitle="Business Development Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Outlet Aktif</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">+2 dari bulan lalu</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Prospek Pipeline</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">4</div>
                  <p className="text-xs text-muted-foreground">1 baru minggu ini</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Penjualan Tertinggi</CardTitle>
                  <BarChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-lg font-bold">Outlet Jakarta Pusat</div>
                  <p className="text-xs text-muted-foreground">Rp 35.5M/minggu</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Reward Tier Tertinggi</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">Gold</div>
                  <p className="text-xs text-muted-foreground">2 outlet mencapai Gold</p>
              </CardContent>
          </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        <div className="xl:col-span-2 space-y-8">
            <div id="sales-analysis" data-section>
                <OutletSalesAnalysis />
            </div>
            <div id="franchise-outlets" data-section>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Manajemen Outlet Franchise</CardTitle>
                            <CardDescription>Kelola data semua outlet franchise yang aktif dan nonaktif.</CardDescription>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/bisdev/outlets">
                                Lihat Semua <ArrowRight className="ml-2 h-4 w-4"/>
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <FranchiseOutlets />
                    </CardContent>
                </Card>
            </div>
        </div>
        
        <div className="space-y-8">
            <div id="outlet-rewards" data-section>
                <OutletRewards />
            </div>
            <div id="partner-pipeline" data-section>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Partner Pipeline</CardTitle>
                            <CardDescription>Lacak progres calon mitra franchise.</CardDescription>
                        </div>
                         <Button asChild variant="outline" size="sm">
                            <Link href="/bisdev/pipeline">
                                Kelola Pipeline <ArrowRight className="ml-2 h-4 w-4"/>
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <PartnerPipeline />
                    </CardContent>
                </Card>
            </div>
            <div id="contract-management" data-section>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Manajemen Kontrak</CardTitle>
                            <CardDescription>Kelola dokumen legal kemitraan.</CardDescription>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/bisdev/contracts">
                                Kelola Kontrak <ArrowRight className="ml-2 h-4 w-4"/>
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Upload, lacak status, dan arsipkan semua kontrak dengan mitra.</p>
                    </CardContent>
                </Card>
            </div>
            <div id="market-survey" data-section>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Market Survey</CardTitle>
                            <CardDescription>Kelola data riset pasar dan kompetitor.</CardDescription>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/bisdev/surveys">
                                Kelola Dokumen <ArrowRight className="ml-2 h-4 w-4"/>
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Upload dan lihat dokumen riset pasar untuk pengambilan keputusan strategis.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

'use client'

import PartnerPipeline from "@/components/bisdev/partner-pipeline";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OpeningsPage() {
    return (
        <DashboardLayout pageTitle="Jadwal Outlet Baru">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/warehouse">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Prospek Outlet untuk Persiapan</CardTitle>
                    <CardDescription>
                        Lacak progres calon mitra yang mendekati tahap pembukaan. Gudang harus bersiap untuk mengirimkan peralatan awal saat status mencapai "Deal".
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <PartnerPipeline />
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}

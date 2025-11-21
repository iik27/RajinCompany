'use client'

import PartnerPipeline from "@/components/bisdev/partner-pipeline";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TrainingsPage() {
    return (
        <DashboardLayout pageTitle="Jadwal Training">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/trainer">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Prospek Outlet Baru untuk Training</CardTitle>
                    <CardDescription>Calon mitra yang mendekati tahap pembukaan dan akan segera membutuhkan jadwal training.</CardDescription>
                </CardHeader>
                <CardContent>
                   <PartnerPipeline />
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}

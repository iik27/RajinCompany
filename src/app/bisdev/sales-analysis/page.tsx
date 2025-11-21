'use client'

import OutletSalesAnalysis from "@/components/bisdev/outlet-sales-analysis";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SalesAnalysisPage() {
    return (
        <DashboardLayout pageTitle="Analisis Penjualan Outlet">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/bisdev">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <OutletSalesAnalysis />
        </DashboardLayout>
    )
}

'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import ProductionTracking from "@/components/produksi/production-tracking";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function InspectionsPage() {
    return (
        <DashboardLayout pageTitle="Inspeksi Produk">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/quality-control">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Daftar Tunggu Inspeksi Kualitas</CardTitle>
                    <CardDescription>
                        Berikut adalah daftar batch produksi yang menunggu untuk diperiksa. Klik pada batch untuk melihat detail dan mencatat hasil inspeksi.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ProductionTracking />
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}

'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Wrench } from "lucide-react";
import Link from "next/link";

export default function FundingRequestPage() {
    return (
        <DashboardLayout pageTitle="Ajukan Dana Quality Control">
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
                    <CardTitle>Fitur Dalam Pengembangan</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center text-center min-h-[300px]">
                    <Wrench className="h-16 w-16 text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Fitur akan segera hadir !</h2>
                    <p className="text-muted-foreground">Kami sedang bekerja keras untuk menyelesaikan fitur ini untuk Anda.</p>
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}

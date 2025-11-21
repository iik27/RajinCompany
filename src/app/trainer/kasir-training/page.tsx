'use client'

import KasirTrainingMode from "@/components/trainer/kasir-training-mode";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function KasirTrainingPage() {
    return (
        <DashboardLayout pageTitle="Mode Latihan Kasir">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/trainer">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <KasirTrainingMode />
        </DashboardLayout>
    )
}

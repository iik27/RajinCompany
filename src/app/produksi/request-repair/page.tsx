'use client'

import MachineRepairForm from "@/components/produksi/machine-repair-form";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RequestRepairPage() {
    return (
        <DashboardLayout pageTitle="Permintaan Perbaikan Mesin">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/produksi">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
             <div className="max-w-2xl mx-auto">
                <MachineRepairForm />
            </div>
        </DashboardLayout>
    )
}
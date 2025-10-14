'use client'

import MaterialPurchaseForm from "@/components/produksi/material-purchase-form";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RecordPurchasePage() {
    return (
        <DashboardLayout pageTitle="Catat Pembelian Bahan Baku">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/produksi">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
             <div className="max-w-2xl mx-auto">
                <MaterialPurchaseForm />
            </div>
        </DashboardLayout>
    )
}

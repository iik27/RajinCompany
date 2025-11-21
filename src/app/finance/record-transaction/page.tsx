'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import RecordTransactionForm from "@/components/finance/record-transaction-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RecordTransactionPage() {
    return (
        <DashboardLayout pageTitle="Catat Transaksi Keuangan">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/finance">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <div className="max-w-2xl mx-auto">
                <RecordTransactionForm />
            </div>
        </DashboardLayout>
    )
}

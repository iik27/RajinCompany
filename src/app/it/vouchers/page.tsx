'use client'

import PosVoucherManagement from "@/components/it/pos-voucher-management";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PosVouchersPage() {
    return (
        <DashboardLayout pageTitle="Manajemen Voucher & Promosi">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/it">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <PosVoucherManagement />
        </DashboardLayout>
    )
}

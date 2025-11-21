'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import OrderHistory from "@/components/mitra/order-history";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OrderHistoryPage() {
    return (
        <DashboardLayout pageTitle="Riwayat Order">
             <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/admin-penjualan">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <OrderHistory />
        </DashboardLayout>
    )
}

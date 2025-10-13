'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import PreOrderForm from "@/components/mitra/pre-order-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewPreOrderPage() {
    return (
        <DashboardLayout pageTitle="Buat Pre-Order Baru">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/admin-penjualan">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <PreOrderForm />
        </DashboardLayout>
    )
}
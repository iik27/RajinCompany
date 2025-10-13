'use client'

import FundingRequests from "@/components/finance/funding-requests";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function FundingRequestsPage() {
    return (
        <DashboardLayout pageTitle="Tinjau Permintaan Dana">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/finance">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <FundingRequests />
        </DashboardLayout>
    )
}
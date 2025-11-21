'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import FundingRequestForm from "@/components/shared/funding-request-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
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
            <div className="max-w-2xl mx-auto">
                <FundingRequestForm />
            </div>
        </DashboardLayout>
    )
}

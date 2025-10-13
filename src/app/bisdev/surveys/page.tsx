'use client'

import MarketSurvey from "@/components/bisdev/market-survey";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SurveysPage() {
    return (
        <DashboardLayout pageTitle="Market Survey">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/bisdev">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <MarketSurvey />
        </DashboardLayout>
    )
}
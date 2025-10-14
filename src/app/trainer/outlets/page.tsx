'use client'

import FranchiseOutlets from "@/components/bisdev/franchise-outlets";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Wrench } from "lucide-react";
import Link from "next/link";

export default function OutletsPage() {
    return (
        <DashboardLayout pageTitle="Data Outlet">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/trainer">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <FranchiseOutlets />
        </DashboardLayout>
    )
}

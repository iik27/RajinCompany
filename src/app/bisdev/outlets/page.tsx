'use client'

import AddOutletForm from "@/components/bisdev/add-outlet-form";
import FranchiseOutlets from "@/components/bisdev/franchise-outlets";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OutletsPage() {
    return (
        <DashboardLayout pageTitle="Manajemen Outlet Franchise">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/bisdev">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
            <div className="space-y-8">
                <AddOutletForm />
                <FranchiseOutlets />
            </div>
        </DashboardLayout>
    )
}
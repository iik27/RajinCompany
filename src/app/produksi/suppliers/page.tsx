'use client'

import SupplierList from "@/components/produksi/supplier-list";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SuppliersPage() {
    return (
        <DashboardLayout pageTitle="Manajemen Supplier">
            <div className="flex items-center gap-4 mb-4">
                <Button asChild variant="outline" size="sm">
                    <Link href="/produksi">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali ke Dashboard
                    </Link>
                </Button>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Daftar Supplier</CardTitle>
                    <CardDescription>Kelola supplier bahan baku Anda.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SupplierList />
                </CardContent>
             </Card>
        </DashboardLayout>
    )
}

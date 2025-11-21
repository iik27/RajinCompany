'use client'

import UserManagement from "@/components/dashboard/user-management";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function UsersPage() {
    return (
        <DashboardLayout pageTitle="Manajemen Pengguna">
            <UserManagement />
        </DashboardLayout>
    )
}

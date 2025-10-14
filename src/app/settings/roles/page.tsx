'use client'

import RoleManagement from "@/components/settings/role-management";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function RolesPage() {
    return (
        <DashboardLayout pageTitle="Roles & Permissions">
            <RoleManagement />
        </DashboardLayout>
    )
}

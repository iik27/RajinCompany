'use client'

import NotificationSettings from "@/components/settings/notification-settings";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function NotificationSettingsPage() {
    return (
        <DashboardLayout pageTitle="Notification Settings">
             <div className="max-w-3xl mx-auto">
                <NotificationSettings />
            </div>
        </DashboardLayout>
    )
}

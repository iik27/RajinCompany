'use client'

import GeneralSettingsForm from "@/components/settings/general-settings-form";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function GeneralSettingsPage() {
    return (
        <DashboardLayout pageTitle="General Settings">
            <div className="max-w-3xl mx-auto">
              <GeneralSettingsForm />
            </div>
        </DashboardLayout>
    )
}

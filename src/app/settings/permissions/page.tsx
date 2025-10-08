import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PermissionManager from '@/components/settings/permission-manager';

export default function PermissionsPage() {
  return (
    <DashboardLayout pageTitle="Manage Permissions">
      <div className="grid gap-8">
        <PermissionManager />
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import NotificationList from '@/components/notifications/notification-list';

export default function NotificationsPage() {
  return (
    <DashboardLayout pageTitle="Notifications">
      <div className="grid gap-8">
        <NotificationList />
      </div>
    </DashboardLayout>
  );
}

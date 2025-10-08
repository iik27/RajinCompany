import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function WarehousePage() {
  return (
    <DashboardLayout pageTitle="Warehouse Dashboard">
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Inventory Status</CardTitle>
            <CardDescription>Current stock levels in the warehouse.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Warehouse inventory details will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

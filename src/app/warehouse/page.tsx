import { DashboardLayout } from '@/components/layout/dashboard-layout';
import FutureOpenings from '@/components/bisdev/future-openings';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';

export default function WarehousePage() {
  return (
    <DashboardLayout pageTitle="Warehouse Dashboard">
      <div className="grid gap-8">
        <Card id="inventory-status" data-section>
          <CardHeader>
            <CardTitle>Inventory Status</CardTitle>
            <CardDescription>Current stock levels in the warehouse.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Warehouse inventory details will be displayed here.</p>
          </CardContent>
        </Card>

        <Separator />

        <div className="grid gap-4" id="upcoming-openings" data-section>
          <h2 className="text-2xl font-semibold">Upcoming Openings for Equipment Preparation</h2>
          <FutureOpenings />
        </div>
        <Separator />
        <div id="production-report" data-section>
          <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

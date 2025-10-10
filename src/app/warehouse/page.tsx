import { DashboardLayout } from '@/components/layout/dashboard-layout';
import PartnerPipeline from '@/components/bisdev/partner-pipeline';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import ProductionReport from '@/components/produksi/production-report';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function WarehousePage() {
  return (
    <DashboardLayout pageTitle="Warehouse Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-8 lg:col-span-2">
            <div id="inventory-status" data-section>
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
            <div id="funding-request" data-section>
                <FundingRequestForm />
            </div>
            <div id="production-report" data-section className="overflow-hidden">
                <ProductionReport />
            </div>
        </div>

        <div className="grid gap-4" id="upcoming-openings" data-section>
          <h2 className="text-2xl font-semibold">Upcoming Openings</h2>
          <p className="text-muted-foreground">Equipment preparation schedule.</p>
          <PartnerPipeline />
        </div>
      </div>
    </DashboardLayout>
  );
}

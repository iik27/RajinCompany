import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import ProductionReport from '@/components/produksi/production-report';
import { Separator } from '@/components/ui/separator';

export default function QualityControlPage() {
  return (
    <DashboardLayout pageTitle="Quality Control Dashboard">
      <div className="grid gap-8">
        <Card id="product-inspection" data-section>
          <CardHeader>
            <CardTitle>Product Inspection</CardTitle>
            <CardDescription>Recent quality control checks.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Quality control inspection details will be displayed here.</p>
          </CardContent>
        </Card>
        <Separator />
        <div id="production-report" data-section>
          <ProductionReport />
        </div>
      </div>
    </DashboardLayout>
  );
}

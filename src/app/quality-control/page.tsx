import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import ProductionReport from '@/components/produksi/production-report';
import { Separator } from '@/components/ui/separator';
import FundingRequestForm from '@/components/shared/funding-request-form';

export default function QualityControlPage() {
  return (
    <DashboardLayout pageTitle="Quality Control Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div id="product-inspection" data-section className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Product Inspection</CardTitle>
              <CardDescription>Recent quality control checks.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Quality control inspection details will be displayed here.</p>
              {/* Placeholder for a more detailed inspection list/table */}
            </CardContent>
          </Card>
        </div>
        <div className="space-y-8">
            <div id="funding-request" data-section>
                <FundingRequestForm />
            </div>
            <div id="production-report" data-section className="overflow-hidden">
              <ProductionReport />
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

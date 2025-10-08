import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function QualityControlPage() {
  return (
    <DashboardLayout pageTitle="Quality Control Dashboard">
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Product Inspection</CardTitle>
            <CardDescription>Recent quality control checks.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Quality control inspection details will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

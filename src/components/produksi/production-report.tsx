import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const reports = [
    { id: 'PROD-001', item: 'Roti Coklat (+ Keju)', quantity: 150, date: '2023-10-26', status: 'Completed', updatedBy: 'Produksi User', updatedAt: '2023-10-26 10:00' },
    { id: 'PUR-005', item: 'Tepung Terigu', quantity: 100, date: '2023-10-25', status: 'Purchased', updatedBy: 'Admin User', updatedAt: '2023-10-25 15:00' },
    { id: 'PROD-002', item: 'Ice Cream Vanilla', quantity: 200, date: '2023-10-24', status: 'Completed', updatedBy: 'Produksi User', updatedAt: '2023-10-24 11:30' },
    { id: 'PUR-006', item: 'Gula Pasir', quantity: 50, date: '2023-10-23', status: 'Purchased', updatedBy: 'Admin User', updatedAt: '2023-10-23 09:15' },
    { id: 'PROD-003', item: 'Roti Original', quantity: 500, date: '2023-10-22', status: 'Completed', updatedBy: 'Produksi User', updatedAt: '2023-10-22 14:00' },
];

export default function ProductionReport() {
    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Production Report</CardTitle>
                    <CardDescription>Recent production and purchase records.</CardDescription>
                </div>
                 <Button size="sm" variant="outline">
                    <FileDown className="mr-2 h-4 w-4"/>
                    Generate Report
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Item</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Last Update</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {reports.map((report) => (
                            <TableRow key={report.id}>
                                <TableCell className="font-medium">{report.id}</TableCell>
                                <TableCell>{report.item}</TableCell>
                                <TableCell>{report.quantity}</TableCell>
                                <TableCell>
                                    <div>{report.updatedAt}</div>
                                    <div className="text-xs text-muted-foreground">by {report.updatedBy}</div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={report.status === 'Completed' ? 'default' : 'secondary'}>
                                        {report.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

    
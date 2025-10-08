import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const orders = [
    { id: '#PO-0751', mitra: 'Mitra Cafe ABC', item: 'Roti Coklat (x50)', date: '2023-11-05', status: 'In Production' },
    { id: '#PO-0750', mitra: 'Mitra Kopi XYZ', item: 'Ice Cream Vanilla (x20)', date: '2023-11-04', status: 'Ready for QC' },
    { id: '#PO-0749', mitra: 'Mitra Warung Jaya', item: 'Roti Keju (x100)', date: '2023-11-02', status: 'Completed' },
];

export default function IncomingOrders() {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'In Production': return 'secondary';
            case 'Ready for QC': return 'default';
            case 'Completed': return 'outline';
            default: return 'secondary';
        }
    }

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Incoming Mitra Orders</CardTitle>
                <CardDescription>Pre-orders from partners forwarded by admin.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Mitra</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.mitra}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(order.status)}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                     <Button variant="outline" size="sm" disabled={order.status !== 'In Production'}>
                                        Update Status
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

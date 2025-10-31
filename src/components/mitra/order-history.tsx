import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const orders = [
    { id: '#PO-0748', item: 'Roti Original (x200)', date: '2023-10-28', status: 'Delivered' },
    { id: '#PO-0745', item: 'Ice Cream Coklat (x50)', date: '2023-10-21', status: 'Delivered' },
    { id: '#PO-0742', item: 'Roti Pandan Butter (x75)', date: '2023-10-15', status: 'Delivered' },
    { id: '#PO-0739', item: 'Roti Coklat (x100)', date: '2023-10-14', status: 'Canceled' },
];

export default function OrderHistory() {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Delivered': return 'default';
            case 'Canceled': return 'destructive';
            default: return 'secondary';
        }
    }

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Order History</CardTitle>
                    <CardDescription>Your past pre-order records.</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export History
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Item Summary</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Invoice</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.item}</TableCell>
                                <TableCell>{order.date}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(order.status)}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                     <Button variant="outline" size="sm" disabled={order.status !== 'Delivered'}>
                                        <FileText className="mr-2 h-4 w-4" />
                                        Download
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

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select';

const orders = [
    { id: '#PO-0751', mitra: 'Mitra Cafe ABC', item: 'Roti Coklat', batch: 'B-240715-01', expiry: '2024-07-22', status: 'In Production' },
    { id: '#PO-0750', mitra: 'Mitra Kopi XYZ', item: 'Ice Cream Vanilla', batch: 'B-240714-03', expiry: '2025-01-14', status: 'Ready for QC' },
    { id: '#PO-0749', mitra: 'Mitra Warung Jaya', item: 'Roti Keju', batch: 'B-240714-01', expiry: '2024-07-21', status: 'Stored' },
    { id: '#PO-0748', mitra: 'Mitra Sejahtera', item: 'Roti Original', batch: 'B-240713-05', expiry: '2024-07-20', status: 'Quality Checked' },
    { id: '#PO-0747', mitra: 'Cafe Kenangan', item: 'Roti Pisang', batch: 'B-240712-02', expiry: '2024-07-19', status: 'Completed' },
];

const productionStatuses = ['Planned', 'In Production', 'Completed', 'Quality Checked', 'Stored'];

export default function ProductionTracking() {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'In Production': return 'secondary';
            case 'Ready for QC':
            case 'Quality Checked': return 'default';
            case 'Stored': return 'outline';
            case 'Completed': return 'default';
            default: return 'secondary';
        }
    }

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Production Monitoring</CardTitle>
                <CardDescription>Track real-time status of production batches.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Item</TableHead>
                                <TableHead>Batch</TableHead>
                                <TableHead>Expiry Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">{order.id}</TableCell>
                                    <TableCell>{order.item}</TableCell>
                                    <TableCell>{order.batch}</TableCell>
                                    <TableCell>{order.expiry}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(order.status)}
                                            className={order.status === 'Ready for QC' ? 'bg-yellow-500 text-white' : order.status === 'Quality Checked' ? 'bg-green-500 text-white' : ''}
                                        >
                                            {order.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <p className="text-xs px-2 py-1.5 text-muted-foreground">Update Status</p>
                                                {productionStatuses.map(status => (
                                                     <DropdownMenuItem key={status} disabled={order.status === status}>
                                                        {status}
                                                     </DropdownMenuItem>
                                                ))}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}

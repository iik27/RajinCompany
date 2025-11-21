import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

const orders = [
    { id: '#PO-0751', mitra: 'Mitra Cafe ABC', item: 'Roti Coklat', batch: 'B-240715-01', expiry: '2024-07-22', status: 'In Production' },
    { id: '#PO-0750', mitra: 'Mitra Kopi XYZ', item: 'Ice Cream Vanilla', batch: 'B-240714-03', expiry: '2025-01-14', status: 'Ready for QC' },
    { id: '#PO-0749', mitra: 'Mitra Warung Jaya', item: 'Roti Keju', batch: 'B-240714-01', expiry: '2024-07-21', status: 'Stored' },
    { id: '#PO-0748', mitra: 'Mitra Sejahtera', item: 'Roti Original', batch: 'B-240713-05', expiry: '2024-07-20', status: 'Quality Checked' },
    { id: '#PO-0747', mitra: 'Cafe Kenangan', item: 'Roti Pisang', batch: 'B-240712-02', expiry: '2024-07-19', status: 'Completed' },
];

const productionStatuses = ['Planned', 'In Production', 'Completed', 'Ready for QC', 'Quality Checked', 'Stored'];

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
        <ScrollArea className="h-[250px]">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Item</TableHead>
                            <TableHead>Batch</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.item}</TableCell>
                                <TableCell>{order.batch}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(order.status)}
                                        className={order.status === 'Ready for QC' ? 'bg-yellow-500 text-white' : order.status === 'Quality Checked' ? 'bg-green-500 text-white' : ''}
                                    >
                                        {order.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </ScrollArea>
    )
}

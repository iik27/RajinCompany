import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, FileText, Download } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const deliveries = [
    { id: '#8291', customer: 'Cafe Bahagia', date: '2023-10-26', status: 'In Transit', updatedBy: 'Logistik User', updatedAt: '2023-10-26 14:30' },
    { id: '#8290', customer: 'Kopi Kenangan', date: '2023-10-25', status: 'Delivered', updatedBy: 'Logistik User', updatedAt: '2023-10-25 18:00' },
    { id: '#8289', customer: 'Supermarket Sejahtera', date: '2023-10-25', status: 'Preparing', updatedBy: 'Admin Penjualan', updatedAt: '2023-10-25 09:00' },
    { id: '#8288', customer: 'Warung Pojok', date: '2023-10-24', status: 'Delivered', updatedBy: 'Logistik User', updatedAt: '2023-10-24 16:45' },
    { id: '#8287', customer: 'Toko Roti Enak', date: '2023-10-23', status: 'Canceled', updatedBy: 'Master Admin', updatedAt: '2023-10-23 11:00' },
];

export default function DeliveryList() {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Delivered': return 'default';
            case 'In Transit': return 'secondary';
            case 'Preparing': return 'outline';
            case 'Canceled': return 'destructive';
            default: return 'secondary';
        }
    }

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Manage Deliveries</CardTitle>
                    <CardDescription>Track and manage all outgoing shipments.</CardDescription>
                </div>
                 <div className='flex gap-2'>
                    <Button size="sm" variant='outline'>
                        <Download className="mr-2 h-4 w-4"/>
                        Export
                    </Button>
                    <Button size="sm">
                        <FileText className="mr-2 h-4 w-4"/>
                        Buat Surat Jalan
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Last Update</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {deliveries.map((delivery) => (
                            <TableRow key={delivery.id}>
                                <TableCell className="font-medium">{delivery.id}</TableCell>
                                <TableCell>{delivery.customer}</TableCell>
                                <TableCell>
                                    <div>{delivery.updatedAt}</div>
                                    <div className="text-xs text-muted-foreground">by {delivery.updatedBy}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(delivery.status)}>
                                        {delivery.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Open menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem>Track Delivery</DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <FileText className="mr-2 h-4 w-4" />
                                                Print Surat Jalan
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

    
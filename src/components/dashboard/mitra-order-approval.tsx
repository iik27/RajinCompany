import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, ChevronDown, Send, X } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

const pendingOrders = [
    { id: '#PO-0752', mitra: 'Mitra Baru Sejahtera', item: 'Roti Pisang (x30), Roti Vanila (x30)', date: '2023-11-06', status: 'Pending Approval' },
    { id: '#PO-0751', mitra: 'Mitra Cafe ABC', item: 'Roti Coklat (x50)', date: '2023-11-05', status: 'Approved' },
    { id: '#PO-0750', mitra: 'Mitra Kopi XYZ', item: 'Ice Cream Vanilla (x20)', date: '2023-11-04', status: 'Approved' },
];

export default function MitraOrderApproval() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Mitra Pre-Order Approval</CardTitle>
                <CardDescription>Review and approve incoming pre-orders from partners.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Mitra</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingOrders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.mitra}</TableCell>
                                <TableCell>{order.item}</TableCell>
                                <TableCell>
                                    <Badge variant={order.status === 'Pending Approval' ? 'destructive' : 'secondary'}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {order.status === 'Pending Approval' ? (
                                        <div className="flex gap-2 justify-end">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="outline" size="sm">
                                                        <Check className="mr-2 h-4 w-4" />
                                                        Approve
                                                        <ChevronDown className="ml-2 h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align='end'>
                                                    <DropdownMenuItem>
                                                         <Send className="mr-2 h-4 w-4" />
                                                        Approve & Send to Production
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                            
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="destructive" size="sm">
                                                        <X className="mr-2 h-4 w-4" />
                                                        Reject
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                     <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure you want to reject?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This action will reject the order {order.id} from {order.mitra}. This cannot be undone.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction className="bg-destructive hover:bg-destructive/90">Reject</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    ) : (
                                        <span className="text-sm text-muted-foreground">Processed</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

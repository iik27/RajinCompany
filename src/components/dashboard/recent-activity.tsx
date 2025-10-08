import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const activities = [
    { user: 'Produksi User', action: 'Added 100 pcs of "Roti Coklat"', type: 'Produksi', time: '2m ago' },
    { user: 'Logistik User', action: 'Shipped order #8291 to Cafe Bahagia', type: 'Logistik', time: '15m ago' },
    { user: 'Admin User', action: 'Added new supplier "PT. Gula Manis"', type: 'Admin', time: '1h ago' },
    { user: 'Bisdev User', action: 'Generated Q3 sales report', type: 'Bisdev', time: '3h ago' },
    { user: 'Produksi User', action: 'Reported low stock on "Tepung Terigu"', type: 'Produksi', time: '5h ago' },
    { user: 'Logistik User', action: 'Delivery to "Kopi Kenangan" completed', type: 'Logistik', time: 'yesterday' },
    { user: 'Admin User', action: 'Deactivated user "John Doe"', type: 'Admin', time: 'yesterday' },
];

export default function RecentActivity() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>A log of recent actions across the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[300px]">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead className="text-right">Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activities.map((activity, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <div className="font-medium">{activity.user}</div>
                                        <Badge variant={activity.type === 'Admin' ? 'destructive' : 'secondary'} className="text-xs">{activity.type}</Badge>
                                    </TableCell>
                                    <TableCell>{activity.action}</TableCell>
                                    <TableCell className="text-right text-muted-foreground">{activity.time}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}

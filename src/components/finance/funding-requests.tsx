import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

const requests = [
    { id: 'REQ-012', division: 'Bisdev', amount: 'Rp 25,000,000', purpose: 'Marketing campaign for new outlet opening', status: 'Pending' },
    { id: 'REQ-011', division: 'Produksi', amount: 'Rp 50,000,000', purpose: 'Purchase of new oven machine', status: 'Approved' },
    { id: 'REQ-010', division: 'Logistik', amount: 'Rp 10,000,000', purpose: 'Vehicle maintenance', status: 'Rejected' },
];

export default function FundingRequests() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Funding Requests</CardTitle>
                <CardDescription>Review and manage funding requests from other divisions.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Division</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Purpose</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {requests.map((request) => (
                                <TableRow key={request.id}>
                                    <TableCell className="font-medium">{request.division}</TableCell>
                                    <TableCell>{request.amount}</TableCell>
                                    <TableCell className="min-w-[250px]">{request.purpose}</TableCell>
                                    <TableCell>
                                        <Badge variant={request.status === 'Pending' ? 'destructive' : request.status === 'Approved' ? 'secondary' : 'outline'}>
                                            {request.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {request.status === 'Pending' ? (
                                            <div className="flex gap-2 justify-end">
                                                <Button variant="outline" size="icon" className="h-8 w-8">
                                                    <Check className="h-4 w-4" />
                                                    <span className="sr-only">Approve</span>
                                                </Button>
                                                <Button variant="destructive" size="icon" className="h-8 w-8">
                                                    <X className="h-4 w-4" />
                                                    <span className="sr-only">Reject</span>
                                                </Button>
                                            </div>
                                        ) : (
                                            <span className="text-sm text-muted-foreground">Processed</span>
                                        )}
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

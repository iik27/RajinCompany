import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, ArrowUp, FileDown } from 'lucide-react';
import { Button } from '../ui/button';

const transactions = [
    { id: 'TRN-001', date: '2023-11-06', description: 'Payment from Mitra Cafe ABC', amount: 'Rp 25,000,000', type: 'in' },
    { id: 'TRN-002', date: '2023-11-06', description: 'Purchase of Tepung Terigu from PT. Bogasari', amount: 'Rp 5,000,000', type: 'out' },
    { id: 'TRN-003', date: '2023-11-05', description: 'Salary Payout - October 2023', amount: 'Rp 150,000,000', type: 'out' },
    { id: 'TRN-004', date: '2023-11-04', description: 'Electricity Bill', amount: 'Rp 7,500,000', type: 'out' },
    { id: 'TRN-005', date: '2023-11-03', description: 'Payment from Kopi Kenangan', amount: 'Rp 15,000,000', type: 'in' },
];

export default function TransactionHistory() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Transaction History</CardTitle>
                    <CardDescription>Record of all incoming and outgoing funds.</CardDescription>
                </div>
                 <Button size="sm" variant="outline">
                    <FileDown className="mr-2 h-4 w-4"/>
                    Export Report
                </Button>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.map((transaction) => (
                                <TableRow key={transaction.id}>
                                    <TableCell className="text-muted-foreground whitespace-nowrap">{transaction.date}</TableCell>
                                    <TableCell className="min-w-[300px]">
                                        <div className="flex items-center gap-2">
                                            <div className={`h-8 w-8 flex items-center justify-center rounded-full flex-shrink-0 ${transaction.type === 'in' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {transaction.type === 'in' ? <ArrowDown className="h-4 w-4"/> : <ArrowUp className="h-4 w-4"/>}
                                            </div>
                                            <span>{transaction.description}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className={`text-right font-medium whitespace-nowrap ${transaction.type === 'in' ? 'text-green-600' : 'text-red-600'}`}>
                                        {transaction.type === 'out' && '- '}{transaction.amount}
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

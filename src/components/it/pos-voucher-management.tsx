'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, MoreHorizontal, TicketPercent } from 'lucide-react';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';

const vouchers = [
    { code: 'DISKONHEMAT', type: 'Percentage', value: '15%', status: 'Active', expiry: '2024-12-31' },
    { code: 'BUY1GET1', type: 'BOGO', value: 'Roti Coklat', status: 'Active', expiry: '2024-08-31' },
    { code: 'POTONG5RB', type: 'Fixed', value: 'Rp 5.000', status: 'Inactive', expiry: '2024-07-31' },
];

export default function PosVoucherManagement() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Voucher & Promotions</CardTitle>
                    <CardDescription>Manage discount vouchers.</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Voucher
                </Button>
            </CardHeader>
            <CardContent>
                 <div className="space-y-4">
                    {vouchers.map(voucher => (
                        <div key={voucher.code} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                                <TicketPercent className="h-6 w-6 text-primary" />
                                <div>
                                    <p className="font-mono font-bold">{voucher.code}</p>
                                    <p className="text-xs text-muted-foreground">Expires: {voucher.expiry}</p>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Badge variant={voucher.status === 'Active' ? 'default' : 'outline'}>
                                    {voucher.status}
                                </Badge>
                                <span className="font-semibold text-sm">{voucher.value}</span>
                            </div>
                        </div>
                    ))}
                 </div>
            </CardContent>
        </Card>
    )
}

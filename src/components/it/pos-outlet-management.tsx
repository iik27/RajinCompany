'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Wifi, WifiOff } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const outlets = [
  { id: 'OUT-001', name: 'Outlet Jakarta Pusat', ipAddress: '192.168.1.101', status: 'Online' },
  { id: 'OUT-002', name: 'Outlet Bandung Kota', ipAddress: '192.168.2.105', status: 'Online' },
  { id: 'OUT-003', name: 'Outlet Surabaya Barat', ipAddress: 'N/A', status: 'Offline' },
  { id: 'OUT-004', name: 'Outlet Medan Baru', ipAddress: '192.168.4.112', status: 'Online' },
];

export default function PosOutletManagement() {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Online': return 'secondary';
            case 'Offline': return 'destructive';
            default: return 'outline';
        }
    }
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>POS Outlet Management</CardTitle>
          <CardDescription>Manage outlet connections to the central POS system.</CardDescription>
        </div>
        <Button size="sm" variant="outline">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Outlet
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Outlet Name</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {outlets.map((outlet) => (
              <TableRow key={outlet.id}>
                <TableCell className="font-medium">{outlet.name}</TableCell>
                <TableCell>{outlet.ipAddress}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(outlet.status)} className={outlet.status === 'Online' ? 'text-green-600 border-green-500' : ''}>
                    {outlet.status === 'Online' ? <Wifi className='mr-2 h-3 w-3' /> : <WifiOff className='mr-2 h-3 w-3' />}
                    {outlet.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit Configuration</DropdownMenuItem>
                      <DropdownMenuItem>Reconnect POS</DropdownMenuItem>
                       <DropdownMenuItem className="text-destructive">Remove Outlet</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

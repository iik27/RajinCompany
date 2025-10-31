'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Trash2, Edit, Upload, Download } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const menuItems = [
  { id: 'MENU-001', name: 'Roti Coklat', category: 'Roti', price: 12000, stock: 150, status: 'Active' },
  { id: 'MENU-002', name: 'Roti Keju', category: 'Roti', price: 12000, stock: 120, status: 'Active' },
  { id: 'MENU-003', name: 'Ice Cream Vanilla', category: 'Ice Cream', price: 15000, stock: 50, status: 'Active' },
  { id: 'MENU-004', name: 'Roti Abon', category: 'Roti', price: 14000, stock: 0, status: 'Inactive' },
  { id: 'MENU-005', name: 'Kopi Susu Gula Aren', category: 'Minuman', price: 18000, stock: 200, status: 'Active' },
];

export default function PosMenuManagement() {
  return (
    <Card>
      <CardHeader>
        <div className='flex flex-row items-center justify-between'>
            <div>
                <CardTitle>Menu Management</CardTitle>
                <CardDescription>Manage products available on the POS system.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                 <Button size="sm" variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Import Menu
                </Button>
                <Button size="sm" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Menu
                </Button>
            </div>
        </div>
        <div className="mt-4 flex justify-end">
            <Button size="sm">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Menu Item
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {menuItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>Rp {item.price.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={item.status === 'Active' ? 'secondary' : 'outline'}>{item.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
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
  );
}

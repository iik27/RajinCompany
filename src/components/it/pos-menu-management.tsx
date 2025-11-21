'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Trash2, Edit, Upload, Download, Store } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import React from 'react';
import { Switch } from '../ui/switch';
import { useToast } from '@/hooks/use-toast';

const menuItems = [
  { id: 'MENU-001', name: 'Roti Coklat', category: 'Roti', price: 12000, isGlobal: true },
  { id: 'MENU-002', name: 'Roti Keju', category: 'Roti', price: 12000, isGlobal: true },
  { id: 'MENU-003', name: 'Ice Cream Vanilla', category: 'Ice Cream', price: 15000, isGlobal: true },
  { id: 'MENU-004', name: 'Roti Abon', category: 'Roti', price: 14000, isGlobal: false },
  { id: 'MENU-005', name: 'Kopi Susu Gula Aren', category: 'Minuman', price: 18000, isGlobal: false },
  { id: 'MENU-006', name: 'Paket Hemat A', category: 'Paketan', price: 25000, isGlobal: false },
  { id: 'MENU-007', name: 'Paket Keluarga', category: 'Paketan', price: 55000, isGlobal: false },
];

const outlets = [
  { id: 'OUT-001', name: 'Outlet Jakarta Pusat' },
  { id: 'OUT-002', name: 'Outlet Bandung Kota' },
  { id: 'OUT-003', name: 'Outlet Surabaya Barat' },
];

// Simulasi data menu aktif per outlet
const initialOutletMenus: Record<string, string[]> = {
    'OUT-001': ['MENU-001', 'MENU-002', 'MENU-003', 'MENU-005'],
    'OUT-002': ['MENU-001', 'MENU-002', 'MENU-003', 'MENU-004', 'MENU-006'],
    'OUT-003': ['MENU-001', 'MENU-002', 'MENU-003', 'MENU-007'],
}

export default function PosMenuManagement() {
  const [selectedOutlet, setSelectedOutlet] = React.useState<string | null>(null);
  const [outletMenus, setOutletMenus] = React.useState(initialOutletMenus);
  const { toast } = useToast();

  const handleToggleMenuItem = (menuItemId: string) => {
    if (!selectedOutlet) return;

    setOutletMenus(prev => {
        const currentMenu = prev[selectedOutlet] || [];
        const isItemActive = currentMenu.includes(menuItemId);
        let newMenu;
        if (isItemActive) {
            newMenu = currentMenu.filter(id => id !== menuItemId);
        } else {
            newMenu = [...currentMenu, menuItemId];
        }
        toast({
            title: "Menu Updated",
            description: `Menu for ${outlets.find(o => o.id === selectedOutlet)?.name} has been updated.`,
        })
        return { ...prev, [selectedOutlet]: newMenu };
    });
  }

  return (
    <Card>
      <CardHeader>
        <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4'>
            <div>
                <CardTitle>POS Menu Management</CardTitle>
                <CardDescription>Manage products for a specific outlet or add new global items.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
                <Button size="sm">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Item
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 border rounded-lg bg-background">
            <Label htmlFor='outlet-select' className='text-base font-semibold'>1. Select an Outlet to Manage</Label>
            <div className='flex items-center gap-2 mt-2'>
                <Store className="h-5 w-5 text-muted-foreground"/>
                <Select onValueChange={setSelectedOutlet}>
                    <SelectTrigger id="outlet-select" className="w-full md:w-[300px]">
                        <SelectValue placeholder="Select an outlet..." />
                    </SelectTrigger>
                    <SelectContent>
                        {outlets.map(outlet => (
                            <SelectItem key={outlet.id} value={outlet.id}>{outlet.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>

        {selectedOutlet && (
            <div>
                <h3 className="text-lg font-semibold mb-4">
                    Manage Menu for: <span className="text-primary">{outlets.find(o => o.id === selectedOutlet)?.name}</span>
                </h3>
                <div className='border rounded-md'>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Active in this Outlet?</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {menuItems.map((item) => {
                        const isItemActive = outletMenus[selectedOutlet]?.includes(item.id) || item.isGlobal;
                        return (
                            <TableRow key={item.id} className={!isItemActive ? 'text-muted-foreground' : ''}>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell>{item.category}</TableCell>
                                <TableCell>
                                    <Badge variant={item.isGlobal ? "secondary" : "outline"}>
                                        {item.isGlobal ? 'Global' : 'Spesifik'}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className='flex items-center justify-end gap-2'>
                                        <Label htmlFor={`switch-${item.id}`} className={cn("text-sm", item.isGlobal && "text-muted-foreground")}>
                                            {isItemActive ? 'Aktif' : 'Non-Aktif'}
                                        </Label>
                                        <Switch
                                            id={`switch-${item.id}`}
                                            checked={isItemActive}
                                            onCheckedChange={() => handleToggleMenuItem(item.id)}
                                            disabled={item.isGlobal}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
                </Table>
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

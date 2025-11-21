'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Trash2, Edit, Upload, Download, Store, Pencil, Check, X } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import React from 'react';
import { Switch } from '../ui/switch';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Input } from '../ui/input';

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

// Simulasi data harga khusus per outlet
const initialPriceOverrides: Record<string, Record<string, number>> = {
    'OUT-001': { 'MENU-005': 20000 }, // Kopi di Jakarta lebih mahal
    'OUT-003': { 'MENU-001': 11000 }, // Roti Coklat di Surabaya lebih murah
};

const formatCurrency = (value: number) => `Rp ${value.toLocaleString('id-ID')}`;

export default function PosMenuManagement() {
  const [selectedOutlet, setSelectedOutlet] = React.useState<string | null>(null);
  const [outletMenus, setOutletMenus] = React.useState(initialOutletMenus);
  const [priceOverrides, setPriceOverrides] = React.useState(initialPriceOverrides);
  const [editingPrice, setEditingPrice] = React.useState<string | number>('');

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

  const handleSetPriceOverride = (menuItemId: string) => {
    if (!selectedOutlet) return;
    const newPrice = Number(editingPrice);
    if (isNaN(newPrice) || newPrice <= 0) {
        toast({ variant: 'destructive', title: "Invalid Price", description: "Please enter a valid positive number." });
        return;
    }
    
    setPriceOverrides(prev => {
        const outletPrices = prev[selectedOutlet] || {};
        const newOutletPrices = { ...outletPrices, [menuItemId]: newPrice };
        toast({ title: "Price Updated", description: `Custom price set for item ${menuItemId} at this outlet.` });
        return { ...prev, [selectedOutlet]: newOutletPrices };
    });
  }
  
  const getEffectivePrice = (menuItem: typeof menuItems[0]): number => {
    if (selectedOutlet && priceOverrides[selectedOutlet] && priceOverrides[selectedOutlet][menuItem.id]) {
        return priceOverrides[selectedOutlet][menuItem.id];
    }
    return menuItem.price;
  }

  return (
    <Card>
      <CardHeader>
        <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4'>
            <div>
                <CardTitle>POS Menu Management</CardTitle>
                <CardDescription>Manage products, availability, and pricing for each outlet.</CardDescription>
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
                    <TableHead>Price</TableHead>
                    <TableHead className="text-center">Active</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {menuItems.map((item) => {
                        const isItemActive = outletMenus[selectedOutlet]?.includes(item.id) || item.isGlobal;
                        const effectivePrice = getEffectivePrice(item);
                        const hasOverride = effectivePrice !== item.price;

                        return (
                            <TableRow key={item.id} className={!isItemActive ? 'text-muted-foreground' : ''}>
                                <TableCell className="font-medium">
                                    {item.name}
                                    <div className="text-xs text-muted-foreground">{item.category} - <Badge variant={item.isGlobal ? "secondary" : "outline"} className="h-auto py-0 px-1">{item.isGlobal ? 'Global' : 'Spesifik'}</Badge></div>
                                </TableCell>
                                <TableCell>
                                    <div className='flex items-center gap-2'>
                                        <span className={cn(hasOverride && "font-bold text-primary")}>{formatCurrency(effectivePrice)}</span>
                                        {hasOverride && <Badge variant="default" className='h-auto py-0 px-1'>Custom</Badge>}
                                    </div>
                                    {hasOverride && <div className="text-xs text-muted-foreground">Base: {formatCurrency(item.price)}</div>}
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className='flex items-center justify-center'>
                                        <Switch
                                            id={`switch-${item.id}`}
                                            checked={isItemActive}
                                            onCheckedChange={() => handleToggleMenuItem(item.id)}
                                            disabled={item.isGlobal}
                                        />
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Popover onOpenChange={(open) => !open && setEditingPrice('')}>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" size="sm" disabled={!isItemActive}>
                                                <Pencil className="mr-2 h-3 w-3" />
                                                Edit Harga
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-60">
                                            <div className="grid gap-4">
                                                <div className="space-y-2">
                                                    <h4 className="font-medium leading-none">Set Custom Price</h4>
                                                    <p className="text-sm text-muted-foreground">
                                                        Enter a new price for <strong>{item.name}</strong> at this outlet.
                                                    </p>
                                                </div>
                                                <Input
                                                    type="number"
                                                    defaultValue={effectivePrice}
                                                    onChange={(e) => setEditingPrice(e.target.value)}
                                                    className="h-8"
                                                />
                                                <Button size="sm" onClick={() => handleSetPriceOverride(item.id)}>
                                                    <Check className="mr-2 h-4 w-4" /> Save
                                                </Button>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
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

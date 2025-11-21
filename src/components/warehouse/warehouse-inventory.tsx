'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "../ui/button"
import { Download, Package, PackageOpen } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"

const finishedGoods = [
    { sku: 'FG-RC-001', name: 'Roti Coklat', quantity: 1500, status: 'In Stock' },
    { sku: 'FG-RK-001', name: 'Roti Keju', quantity: 1250, status: 'In Stock' },
    { sku: 'FG-IV-001', name: 'Ice Cream Vanilla (Liter)', quantity: 500, status: 'In Stock' },
    { sku: 'FG-RA-001', name: 'Roti Abon', quantity: 0, status: 'Out of Stock' },
]

const rawMaterials = [
    { sku: 'RM-TP-001', name: 'Tepung Terigu (kg)', quantity: 2500, status: 'In Stock' },
    { sku: 'RM-GL-001', name: 'Gula Pasir (kg)', quantity: 1500, status: 'In Stock' },
    { sku: 'RM-CB-001', name: 'Coklat Batang (kg)', quantity: 800, status: 'Low Stock' },
    { sku: 'RM-SB-001', name: 'Susu Bubuk (kg)', quantity: 450, status: 'In Stock' },
]

const getStatusVariant = (status: string, quantity: number) => {
    if (status === 'Out of Stock' || quantity === 0) return 'destructive';
    if (status === 'Low Stock') return 'destructive';
    return 'secondary';
}

export default function WarehouseInventory() {
    return (
        <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Warehouse Inventory Status</CardTitle>
                    <CardDescription>Real-time stock levels for all items.</CardDescription>
                </div>
                 <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export All Inventory
                </Button>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="finished-goods">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="finished-goods">
                            <Package className="mr-2 h-4 w-4" />
                            Barang Jadi (Finished Goods)
                        </TabsTrigger>
                        <TabsTrigger value="raw-materials">
                             <PackageOpen className="mr-2 h-4 w-4" />
                            Bahan Baku (Raw Materials)
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="finished-goods">
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>SKU</TableHead>
                                    <TableHead>Product Name</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {finishedGoods.map((item) => (
                                    <TableRow key={item.sku}>
                                        <TableCell className="font-mono">{item.sku}</TableCell>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell>{item.quantity.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusVariant(item.status, item.quantity)}>{item.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                    <TabsContent value="raw-materials">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>SKU</TableHead>
                                    <TableHead>Material Name</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {rawMaterials.map((item) => (
                                    <TableRow key={item.sku}>
                                        <TableCell className="font-mono">{item.sku}</TableCell>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell>{item.quantity.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusVariant(item.status, item.quantity)}>{item.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}

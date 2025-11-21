'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { PlusCircle, Upload, Download } from "lucide-react"
import { Badge } from "../ui/badge"
import { ScrollArea } from "../ui/scroll-area"

const suppliers = [
    { id: 'SUP-001', name: 'PT. Bogasari', material: 'Tepung Terigu', status: 'Active' },
    { id: 'SUP-002', name: 'PT. Gula Manis', material: 'Gula Pasir', status: 'Active' },
    { id: 'SUP-003', name: 'CV. Coklat Abadi', material: 'Coklat Batang', status: 'Active' },
    { id: 'SUP-004', name: 'Susu Sehat Selalu', material: 'Susu Bubuk', status: 'Inactive' },
]

export default function SupplierList() {
    return (
        <>
            <div className="flex justify-end gap-2 mb-4">
                 <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Import
                </Button>
                <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
                <Button size="sm">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Supplier
                </Button>
            </div>
            <ScrollArea className="h-[150px] border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Supplier Name</TableHead>
                            <TableHead>Main Material</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {suppliers.map((supplier) => (
                            <TableRow key={supplier.id}>
                                <TableCell className="font-medium">{supplier.name}</TableCell>
                                <TableCell>{supplier.material}</TableCell>
                                <TableCell>
                                    <Badge variant={supplier.status === 'Active' ? 'secondary' : 'outline'} className={supplier.status === 'Active' ? 'text-green-600 border-green-500' : ''}>{supplier.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </>
    )
}

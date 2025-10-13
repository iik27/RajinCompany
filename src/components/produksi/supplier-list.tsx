'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { PlusCircle, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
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
        <ScrollArea className="h-[250px]">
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
                                <Badge variant={supplier.status === 'Active' ? 'secondary' : 'outline'}>{supplier.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </ScrollArea>
    )
}

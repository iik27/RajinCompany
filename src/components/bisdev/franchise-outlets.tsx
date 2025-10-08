'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal } from "lucide-react"
import { Button } from "../ui/button"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "../ui/dropdown-menu"

const outlets = [
    { id: 'OUT-001', name: 'Outlet Jakarta Pusat', pic: 'Budi Santoso', tier: 'Gold', status: 'Active' },
    { id: 'OUT-002', name: 'Outlet Bandung Kota', pic: 'Citra Lestari', tier: 'Silver', status: 'Active' },
    { id: 'OUT-003', name: 'Outlet Surabaya Barat', pic: 'Dewi Anggraini', tier: 'Gold', status: 'Active' },
    { id: 'OUT-004', name: 'Outlet Medan Baru', pic: 'Eko Prasetyo', tier: 'Bronze', status: 'Inactive' },
]

export default function FranchiseOutlets() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Franchise Outlets</CardTitle>
                <CardDescription>List of all active and inactive franchise outlets.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Outlet Name</TableHead>
                            <TableHead>PIC</TableHead>
                            <TableHead>Tier</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {outlets.map((outlet) => (
                            <TableRow key={outlet.id}>
                                <TableCell className="font-medium">{outlet.name}</TableCell>
                                <TableCell>{outlet.pic}</TableCell>
                                <TableCell>
                                    <Badge variant={outlet.tier === 'Gold' ? 'default' : outlet.tier === 'Silver' ? 'secondary' : 'outline'}>{outlet.tier}</Badge>
                                </TableCell>
                                <TableCell>
                                     <Badge variant={outlet.status === 'Active' ? 'secondary' : 'destructive'} className={outlet.status === 'Active' ? 'text-green-600 border-green-600' : ''}>{outlet.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>View Details</DropdownMenuItem>
                                            <DropdownMenuItem>Edit</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

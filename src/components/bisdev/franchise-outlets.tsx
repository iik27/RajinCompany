'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Download } from "lucide-react"
import { Button } from "../ui/button"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "../ui/dropdown-menu"
import { ScrollArea } from "../ui/scroll-area"

const outlets = [
    { id: 'OUT-001', name: 'Outlet Jakarta Pusat', pic: 'Budi Santoso', tier: 'Gold', status: 'Active', contractEnd: '2025-12-31', royalty: '5%', updatedBy: 'Bisdev User' },
    { id: 'OUT-002', name: 'Outlet Bandung Kota', pic: 'Citra Lestari', tier: 'Silver', status: 'Active', contractEnd: '2026-06-30', royalty: '5%', updatedBy: 'Master Admin' },
    { id: 'OUT-003', name: 'Outlet Surabaya Barat', pic: 'Dewi Anggraini', tier: 'Gold', status: 'Active', contractEnd: '2025-08-15', royalty: '5%', updatedBy: 'Bisdev User' },
    { id: 'OUT-004', name: 'Outlet Medan Baru', pic: 'Eko Prasetyo', tier: 'Bronze', status: 'Inactive', contractEnd: '2024-09-01', royalty: '7%', updatedBy: 'Master Admin' },
]

export default function FranchiseOutlets() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Franchise Outlets</CardTitle>
                    <CardDescription>List of all active and inactive franchise outlets.</CardDescription>
                </div>
                 <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export List
                </Button>
            </CardHeader>
            <CardContent>
                 <ScrollArea className="h-[250px]">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Outlet Name</TableHead>
                                <TableHead>Contract End</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {outlets.map((outlet) => (
                                <TableRow key={outlet.id}>
                                    <TableCell className="font-medium">
                                        <div className="font-medium">{outlet.name}</div>
                                        <div className="text-sm text-muted-foreground">{outlet.pic}</div>
                                    </TableCell>
                                    <TableCell>
                                        <div>{outlet.contractEnd}</div>
                                        <div className="text-xs text-muted-foreground">by {outlet.updatedBy}</div>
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
                                                <DropdownMenuItem>Edit Contract</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                 </ScrollArea>
            </CardContent>
        </Card>
    )
}

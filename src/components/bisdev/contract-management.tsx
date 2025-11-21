'use client'

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Download, Upload, PlusCircle, FileText } from "lucide-react"
import { Button } from "../ui/button"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "../ui/dropdown-menu"
import { useToast } from '@/hooks/use-toast';
import { Input } from '../ui/input';

const contracts = [
    { id: 'CTR-001', partner: 'Siti Hartono (Yogyakarta)', status: 'Active', signedDate: '2024-07-01', expiryDate: '2029-07-01', file: 'kontrak_siti_hartono.pdf' },
    { id: 'CTR-002', partner: 'Rina Wijaya (Semarang)', status: 'Signed', signedDate: '2024-07-20', expiryDate: '2029-07-20', file: 'kontrak_rina_wijaya.pdf' },
    { id: 'CTR-003', partner: 'Ahmad Faisal (Makassar)', status: 'Sent to Partner', signedDate: null, expiryDate: null, file: null },
    { id: 'CTR-004', partner: 'I Gede Wira (Bali)', status: 'Drafting', signedDate: null, expiryDate: null, file: null },
]

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Active': return 'secondary';
        case 'Signed': return 'default';
        case 'Sent to Partner': return 'outline';
        case 'Drafting': return 'destructive';
        default: return 'outline';
    }
}
const getStatusClass = (status: string) => {
    if (status === 'Active') return 'text-green-600 border-green-500';
    if (status === 'Signed') return 'bg-blue-500 text-white border-blue-500';
    return '';
}

export default function ContractManagement() {
    const { toast } = useToast();

    const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            toast({
                title: 'File Uploaded (Simulation)',
                description: `${file.name} has been uploaded.`,
            });
        }
    };
    
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Contract Management</CardTitle>
                    <CardDescription>Track all franchise partnership contracts.</CardDescription>
                </div>
                 <Button size="sm">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Contract
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Partner</TableHead>
                            <TableHead>Signed Date</TableHead>
                            <TableHead>Expiry Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {contracts.map((contract) => (
                            <TableRow key={contract.id}>
                                <TableCell className="font-medium">
                                    <div className="font-medium">{contract.partner}</div>
                                    <div className="text-sm text-muted-foreground">{contract.id}</div>
                                </TableCell>
                                <TableCell>{contract.signedDate || '-'}</TableCell>
                                <TableCell>{contract.expiryDate || '-'}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusBadge(contract.status)} className={getStatusClass(contract.status)}>
                                        {contract.status}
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
                                            <DropdownMenuItem disabled={!contract.file}>
                                                <Download className="mr-2 h-4 w-4" />
                                                Download Contract
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="relative cursor-pointer">
                                                <Upload className="mr-2 h-4 w-4" />
                                                Upload Signed Doc
                                                <Input 
                                                    id={`file-upload-${contract.id}`}
                                                    type="file" 
                                                    accept=".pdf"
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                    onChange={handleUpload}
                                                />
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem>
                                                <FileText className="mr-2 h-4 w-4"/>
                                                View Details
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
    )
}

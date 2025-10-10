'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { users, type UserRole } from "@/lib/auth";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Save } from "lucide-react";

const pages = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'produksi', label: 'Produksi' },
    { id: 'logistik', label: 'Logistik' },
    { id: 'bisdev', label: 'Bisdev' },
    { id: 'admin-penjualan', label: 'Admin Penjualan' },
    { id: 'finance', label: 'Finance' },
    { id: 'it', label: 'IT (POS)' },
    { id: 'inventory', label: 'Inventory AI' },
    { id: 'warehouse', label: 'Warehouse' },
    { id: 'quality-control', label: 'Quality Control' },
    { id: 'trainer', label: 'Trainer' },
    { id: 'settings', label: 'Settings' },
]

// In a real app, this would come from a database
const initialPermissions: Record<UserRole, string[]> = {
    'Master Admin': ['dashboard', 'produksi', 'logistik', 'bisdev', 'admin-penjualan', 'finance', 'it', 'inventory', 'warehouse', 'quality-control', 'trainer', 'settings'],
    'Produksi': ['produksi', 'inventory'],
    'Logistik': ['logistik', 'inventory'],
    'Bisdev': ['bisdev'],
    'Admin Penjualan': ['admin-penjualan'],
    'Finance': ['finance'],
    'IT': ['it'],
    'Warehouse': ['warehouse'],
    'Quality Control': ['quality-control'],
    'Trainer': ['trainer'],
}

export default function PermissionManager() {
    // In a real application, you would use state and effects to manage and save permissions.
    // For this example, we'll just display the structure.

    const roles = users.filter(u => u.role !== 'Master Admin');

    return (
        <Card>
            <CardHeader>
                <CardTitle>Role-Based Access Control</CardTitle>
                <CardDescription>
                    Manage which pages each user role can access. Master Admin has access to all pages.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {roles.map(role => (
                    <div key={role.role} className="border p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-4">{role.role}</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {pages.map(page => (
                                <div key={page.id} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`${role.role}-${page.id}`}
                                        defaultChecked={initialPermissions[role.role as Exclude<UserRole, 'Master Admin'>]?.includes(page.id)}
                                        disabled={role.role === 'Master Admin'}
                                    />
                                    <Label htmlFor={`${role.role}-${page.id}`} className="font-normal">
                                        {page.label}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </CardContent>
            <CardFooter>
                 <Button className="ml-auto">
                    <Save className="mr-2 h-4 w-4" />
                    Save Permissions
                </Button>
            </CardFooter>
        </Card>
    );
}

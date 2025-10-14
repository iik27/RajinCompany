'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { users, type UserRole } from "@/lib/auth";
import { Button } from "../ui/button";
import { Edit, PlusCircle, Save, Trash2, UserRoundCog } from "lucide-react";
import PermissionManager from "./permission-manager";
import { Separator } from "../ui/separator";

const roles: UserRole[] = [
    'Master Admin', 'Produksi', 'Logistik', 'Bisdev', 'Warehouse', 
    'Quality Control', 'Trainer', 'Admin Penjualan', 'Finance', 'IT'
];

export default function RoleManagement() {
    return (
        <div className="grid gap-8">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Role Management</CardTitle>
                        <CardDescription>
                            Define user roles within the system. Master Admin role cannot be edited.
                        </CardDescription>
                    </div>
                     <Button size="sm" variant="outline">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Role
                    </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                    {roles.map(role => (
                        <div key={role} className="flex items-center justify-between p-3 border rounded-lg">
                           <div className="flex items-center gap-3">
                             <UserRoundCog className="h-5 w-5 text-muted-foreground" />
                             <p className="font-medium">{role}</p>
                           </div>
                           {role !== 'Master Admin' && (
                               <div className="flex items-center gap-2">
                                   <Button variant="ghost" size="icon" className="h-8 w-8">
                                       <Edit className="h-4 w-4" />
                                   </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                       <Trash2 className="h-4 w-4" />
                                   </Button>
                               </div>
                           )}
                        </div>
                    ))}
                </CardContent>
            </Card>
            <Separator />
            <PermissionManager />
        </div>
    );
}

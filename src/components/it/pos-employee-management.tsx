'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, UserPlus } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const employees = [
  { id: 'EMP-01', name: 'Putri Ayu', role: 'Kasir', outlet: 'Outlet Jakarta Pusat', avatar: '/avatars/cashier1.jpg' },
  { id: 'EMP-02', name: 'Bambang S.', role: 'Kasir', outlet: 'Outlet Bandung Kota', avatar: '/avatars/cashier2.jpg' },
  { id: 'EMP-03', name: 'Rani Wulandari', role: 'SPV', outlet: 'Outlet Jakarta Pusat', avatar: '/avatars/cashier3.jpg' },
];

export default function PosEmployeeManagement() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>POS Employee</CardTitle>
            <CardDescription>Manage employee access to the POS.</CardDescription>
        </div>
         <Button variant="outline" size="sm">
            <UserPlus className="mr-2 h-4 w-4" />
            Add Employee
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {employees.map((employee) => (
            <div key={employee.id} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={employee.avatar} alt={employee.name} />
                  <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{employee.name}</p>
                  <p className="text-sm text-muted-foreground">{employee.role} at {employee.outlet}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem>Edit Details</DropdownMenuItem>
                    <DropdownMenuItem>Reset PIN</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

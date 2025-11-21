'use client';

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users as staticUsers, type User, type UserRole } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import React from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/auth-context";

const formSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters."),
    role: z.string().nonempty({ message: 'Please select a role.' }),
})

function UserRow({ user }: { user: User }) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.role}</p>
                </div>
            </div>
            <Button variant="ghost" size="sm">Edit</Button>
        </div>
    )
}

function UserRowSkeleton() {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-3 w-[70px]" />
                </div>
            </div>
            <Skeleton className="h-8 w-[50px]" />
        </div>
    )
}

export default function UserManagement() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [users, setUsers] = React.useState<User[]>(staticUsers);
    const [isLoading, setIsLoading] = React.useState(false);
    const { user: currentUser } = useAuth();
    const { toast } = useToast();
    
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            role: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        const newUser: User = {
            id: `user-${Date.now()}`,
            name: values.name,
            role: values.role as UserRole,
            avatar: `https://i.pravatar.cc/150?u=${values.name}`,
        };
        
        setUsers(prevUsers => [...prevUsers, newUser]);
        
        toast({
            title: 'User Created (Simulation)',
            description: `${values.name} has been added to the local list.`,
        });
        
        form.reset();
        setIsOpen(false);
    }
    
    const availableRoles = staticUsers.map(u => u.role);

    return (
        <Card className="shadow-sm h-full flex flex-col">
            <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage system users (local data).</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <ScrollArea className="h-[250px] pr-4">
                    <div className="space-y-4">
                        {isLoading && Array.from({ length: 5 }).map((_, i) => <UserRowSkeleton key={i} />)}
                        {!isLoading && users?.map((user) => (
                            <UserRow key={user.id || user.name} user={user} />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter>
                 <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button size="sm" variant="outline" className="w-full">
                            <UserPlus className="mr-2 h-4 w-4"/>
                            Add User
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New User</DialogTitle>
                            <DialogDescription>
                                Fill in the details to create a new user account. This is a simulation.
                            </DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>User Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Jane Doe" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="role"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>User Role</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a role..." />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                            {availableRoles.map((role) => (
                                                <SelectItem key={role} value={role}>
                                                {role}
                                                </SelectItem>
                                            ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button type="button" variant="secondary">Cancel</Button>
                                    </DialogClose>
                                    <Button type="submit">Create User</Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </DialogContent>
                </Dialog>
            </CardFooter>
        </Card>
    )
}

'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "../ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import React from "react";

const notificationTypes = {
  system: [
    { id: 'new-user', label: 'New User Registration' },
    { id: 'role-change', label: 'User Role Changed' },
  ],
  orders: [
    { id: 'new-pre-order', label: 'New Pre-Order Submitted' },
    { id: 'order-approved', label: 'Order Approved' },
    { id: 'order-rejected', label: 'Order Rejected' },
  ],
  production: [
    { id: 'production-complete', label: 'Production Batch Completed' },
    { id: 'low-stock', label: 'Low Stock Warning' },
  ],
  logistics: [
    { id: 'ready-for-delivery', label: 'Order Ready for Delivery' },
    { id: 'delivery-shipped', label: 'Delivery Shipped' },
    { id: 'delivery-completed', label: 'Delivery Completed' },
  ],
};

export default function NotificationSettings() {
    const { toast } = useToast();
    const [settings, setSettings] = React.useState({
        'new-user': true,
        'role-change': true,
        'new-pre-order': true,
        'order-approved': true,
        'order-rejected': false,
        'production-complete': true,
        'low-stock': true,
        'ready-for-delivery': true,
        'delivery-shipped': false,
        'delivery-completed': true,
    });

    const handleToggle = (id: string) => {
        setSettings(prev => ({ ...prev, [id]: !prev[id as keyof typeof settings] }));
    }

    const handleSave = () => {
        console.log("Saved notification settings:", settings);
        toast({
            title: "Settings Saved",
            description: "Your notification preferences have been updated."
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Manage the in-app and email notifications you receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {Object.entries(notificationTypes).map(([category, items]) => (
                    <div key={category}>
                        <h4 className="text-lg font-semibold capitalize mb-4">{category}</h4>
                        <div className="space-y-3">
                            {items.map(item => (
                                <div key={item.id} className="flex items-center justify-between p-3 border rounded-md">
                                    <Label htmlFor={item.id} className="font-normal">{item.label}</Label>
                                    <Switch
                                        id={item.id}
                                        checked={settings[item.id as keyof typeof settings]}
                                        onCheckedChange={() => handleToggle(item.id)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </CardContent>
            <CardFooter>
                <Button className="ml-auto" onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Preferences
                </Button>
            </CardFooter>
        </Card>
    )
}

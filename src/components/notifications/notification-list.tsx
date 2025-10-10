'use client';

import { useAuth } from '@/contexts/auth-context';
import { notifications, type Notification } from '@/lib/notifications';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Bell, Check, Package, ThumbsUp, Truck, UserCheck, Warehouse, X } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import React from 'react';

const iconMap: Record<Notification['type'], React.ElementType> = {
  'New Pre-Order': ThumbsUp,
  'Order Approved': UserCheck,
  'Order Ready': Package,
  'Delivery Update': Truck,
  'New Outlet': Warehouse,
  'QC Required': Check,
};

const getActionForNotification = (notification: Notification) => {
  if (notification.status === 'unread' && notification.type === 'New Pre-Order') {
    return (
      <div className="flex gap-2 mt-2">
        <Button size="sm" variant="outline">
          <Check className="mr-2 h-4 w-4" /> Approve
        </Button>
        <Button size="sm" variant="destructive">
          <X className="mr-2 h-4 w-4" /> Reject
        </Button>
      </div>
    );
  }
  if (notification.status === 'unread' && notification.type === 'QC Required') {
    return (
        <Button size="sm" variant="outline" className='mt-2'>
          <Check className="mr-2 h-4 w-4" /> Mark as Inspected
        </Button>
    );
  }
  return null;
};


export default function NotificationList() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Please log in to see your notifications.</p>
        </CardContent>
      </Card>
    );
  }

  const userNotifications = notifications.filter(
    (notif) => notif.roles.includes(user.role) || notif.roles.includes('All')
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Here are the latest updates for the {user.role} division.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {userNotifications.length > 0 ? (
          <div className="space-y-4">
            {userNotifications.map((notification) => {
              const Icon = iconMap[notification.type] || Bell;
              return (
                <div key={notification.id} className="flex items-start gap-4 p-4 border rounded-lg">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    {getActionForNotification(notification)}
                  </div>
                  {notification.status === 'unread' && (
                    <div className="h-2.5 w-2.5 rounded-full bg-accent mt-1" />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Bell className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-medium">No New Notifications</h3>
            <p className="mt-1 text-sm text-muted-foreground">You're all caught up!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

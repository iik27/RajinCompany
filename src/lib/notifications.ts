import type { UserRole } from './auth';

export type NotificationType = 
  | 'New Pre-Order'
  | 'Order Approved'
  | 'Order Ready'
  | 'Delivery Update'
  | 'New Outlet'
  | 'QC Required';

export type Notification = {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: NotificationType;
  status: 'read' | 'unread';
  roles: (UserRole | 'All')[];
};

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'New Pre-Order #PO-0752',
    message: 'Mitra Baru Sejahtera has submitted a new pre-order for approval.',
    timestamp: '5m ago',
    type: 'New Pre-Order',
    status: 'unread',
    roles: ['Master Admin'],
  },
  {
    id: 'notif-2',
    title: 'Order #PO-0751 Approved',
    message: 'Your order for Roti Coklat (x50) has been approved and is now in production.',
    timestamp: '1h ago',
    type: 'Order Approved',
    status: 'read',
    roles: ['Admin Penjualan'],
  },
  {
    id: 'notif-3',
    title: 'Order #PO-0751 Approved',
    message: 'Order from Mitra Cafe ABC has been approved. Please start production.',
    timestamp: '1h ago',
    type: 'Order Approved',
    status: 'unread',
    roles: ['Produksi'],
  },
  {
    id: 'notif-4',
    title: 'Order #PO-0750 Ready for QC',
    message: 'Production for Ice Cream Vanilla (x20) is complete and awaits quality control.',
    timestamp: '3h ago',
    type: 'QC Required',
    status: 'unread',
    roles: ['Quality Control'],
  },
  {
    id: 'notif-5',
    title: 'Order #PO-0750 Ready for Pickup',
    message: 'Order for Mitra Kopi XYZ is ready. Please arrange for delivery.',
    timestamp: '3h ago',
    type: 'Order Ready',
    status: 'unread',
    roles: ['Logistik'],
  },
  {
    id: 'notif-6',
    title: 'New Outlet: Semarang',
    message: 'A new outlet in Semarang is scheduled for installation on 2024-09-15.',
    timestamp: '1d ago',
    type: 'New Outlet',
    status: 'read',
    roles: ['Warehouse', 'Trainer'],
  },
  {
    id: 'notif-7',
    title: 'Delivery to Kopi Kenangan',
    message: 'Delivery #8290 has been successfully delivered.',
    timestamp: '2d ago',
    type: 'Delivery Update',
    status: 'read',
    roles: ['Logistik', 'Admin Penjualan'],
  },
];

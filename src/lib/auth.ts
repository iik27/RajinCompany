import { FieldValue } from "firebase/firestore";

export type UserRole = 'Master Admin' | 'Produksi' | 'Logistik' | 'Bisdev' | 'Warehouse' | 'Quality Control' | 'Trainer' | 'Admin Penjualan' | 'Finance' | 'IT';

export interface User {
  id?: string;
  name: string;
  role: UserRole;
  avatar: string;
  createdAt?: FieldValue;
  createdBy?: string;
  updatedAt?: FieldValue;
  updatedBy?: string;
}

export const users: User[] = [
  { name: 'Admin User', role: 'Master Admin', avatar: '/avatars/admin.jpg' },
  { name: 'Produksi User', role: 'Produksi', avatar: '/avatars/produksi.jpg' },
  { name: 'Logistik User', role: 'Logistik', avatar: '/avatars/logistik.jpg' },
  { name: 'Bisdev User', role: 'Bisdev', avatar: '/avatars/bisdev.jpg' },
  { name: 'Admin Penjualan User', role: 'Admin Penjualan', avatar: '/avatars/sales-admin.jpg' },
  { name: 'Warehouse User', role: 'Warehouse', avatar: '/avatars/warehouse.jpg' },
  { name: 'QC User', role: 'Quality Control', avatar: '/avatars/qc.jpg' },
  { name: 'Trainer User', role: 'Trainer', avatar: '/avatars/trainer.jpg' },
  { name: 'Finance User', role: 'Finance', avatar: '/avatars/finance.jpg' },
  { name: 'IT User', role: 'IT', avatar: '/avatars/it.jpg' },
];

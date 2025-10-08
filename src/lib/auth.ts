export type UserRole = 'Master Admin' | 'Produksi' | 'Logistik' | 'Bisdev';

export interface User {
  name: string;
  role: UserRole;
  avatar: string;
}

export const users: User[] = [
  { name: 'Admin User', role: 'Master Admin', avatar: '/avatars/admin.jpg' },
  { name: 'Produksi User', role: 'Produksi', avatar: '/avatars/produksi.jpg' },
  { name: 'Logistik User', role: 'Logistik', avatar: '/avatars/logistik.jpg' },
  { name: 'Bisdev User', role: 'Bisdev', avatar: '/avatars/bisdev.jpg' },
];

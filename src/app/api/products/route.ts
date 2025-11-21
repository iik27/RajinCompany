import { NextResponse } from 'next/server';

// Di aplikasi nyata, data ini akan diambil dari database seperti Firestore.
// Untuk contoh ini, kita menggunakan data statis.
const menuItems = [
  { id: 'MENU-001', name: 'Roti Coklat', category: 'Roti', price: 12000, stock: 150, status: 'Active' },
  { id: 'MENU-002', name: 'Roti Keju', category: 'Roti', price: 12000, stock: 120, status: 'Active' },
  { id: 'MENU-003', name: 'Ice Cream Vanilla', category: 'Ice Cream', price: 15000, stock: 50, status: 'Active' },
  { id: 'MENU-004', name: 'Roti Abon', category: 'Roti', price: 14000, stock: 0, status: 'Inactive' },
  { id: 'MENU-005', name: 'Kopi Susu Gula Aren', category: 'Minuman', price: 18000, stock: 200, status: 'Active' },
];

/**
 * Handler untuk permintaan GET ke /api/products.
 * Mengembalikan daftar semua produk yang tersedia.
 */
export async function GET(request: Request) {
  try {
    // Di sini Anda bisa menambahkan logika untuk mengambil data dari database.
    // Contoh: const products = await getProductsFromFirestore();

    // Untuk sekarang, kita kembalikan data statis.
    return NextResponse.json(menuItems);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

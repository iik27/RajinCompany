'use client'

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, Trash2, X, CreditCard, QrCode, Wallet, ReceiptText, Undo2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"


const trainingProducts = [
  { id: 'roti-coklat', name: 'Roti Coklat', price: 12000, image: 'https://picsum.photos/seed/101/200/200' },
  { id: 'roti-keju', name: 'Roti Keju', price: 12000, image: 'https://picsum.photos/seed/102/200/200' },
  { id: 'ice-cream-vanila', name: 'Ice Cream Vanila', price: 15000, image: 'https://picsum.photos/seed/103/200/200' },
  { id: 'kopi-susu', name: 'Kopi Susu', price: 18000, image: 'https://picsum.photos/seed/104/200/200' },
  { id: 'roti-pisang', name: 'Roti Pisang', price: 13000, image: 'https://picsum.photos/seed/105/200/200' },
  { id: 'teh-melati', name: 'Teh Melati', price: 8000, image: 'https://picsum.photos/seed/106/200/200' },
];

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
};

export default function KasirTrainingMode() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastOrder, setLastOrder] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const handleAddToCart = (product: typeof trainingProducts[0]) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleQuantityChange = (id: string, delta: number) => {
    setCart(prevCart =>
      prevCart
        .map(item => {
          if (item.id === id) {
            const newQuantity = item.quantity + delta;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };
  
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = (method: string) => {
    if (cart.length === 0) {
        toast({
            variant: "destructive",
            title: "Keranjang Kosong",
            description: "Tidak bisa melakukan pembayaran untuk keranjang yang kosong.",
        })
        return;
    }
    console.log(`Simulasi Pembayaran dengan ${method} sebesar ${formatCurrency(total)}`);
    setLastOrder([...cart]);
    setShowReceipt(true);
    setCart([]);
  }

  const handleNewOrder = () => {
    setShowReceipt(false);
    setLastOrder([]);
  }


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Product Selection */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>1. Pilih Produk</CardTitle>
            <CardDescription>Klik pada produk untuk menambahkannya ke keranjang pesanan.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {trainingProducts.map(product => (
              <Card 
                key={product.id} 
                onClick={() => handleAddToCart(product)}
                className="cursor-pointer hover:shadow-lg hover:border-primary transition-all group"
              >
                <div className="aspect-square overflow-hidden rounded-t-lg">
                   <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="p-3 text-center">
                  <p className="font-semibold text-sm">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{formatCurrency(product.price)}</p>
                </div>
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Order & Payment */}
      <div>
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>2. Pesanan</CardTitle>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Keranjang pesanan kosong.</p>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{formatCurrency(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-2 border rounded-md">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleQuantityChange(item.id, -1)}><Minus className="h-3 w-3"/></Button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleQuantityChange(item.id, 1)}><Plus className="h-3 w-3"/></Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {cart.length > 0 && <Separator className="my-4" />}
            <div className="space-y-1">
                <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                </div>
            </div>
            {cart.length > 0 && 
                <Button variant="destructive" size="sm" className="w-full mt-4" onClick={handleClearCart}>
                    <Trash2 className="mr-2 h-4 w-4"/> Kosongkan Keranjang
                </Button>
            }
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
             <p className="text-sm font-semibold mb-2">3. Pilih Metode Pembayaran</p>
             <div className="grid grid-cols-3 gap-2 w-full">
                <Button variant="outline" onClick={() => handlePayment('Tunai')}><Wallet className="mr-2 h-4 w-4"/>Tunai</Button>
                <Button variant="outline" onClick={() => handlePayment('QRIS')}><QrCode className="mr-2 h-4 w-4"/>QRIS</Button>
                <Button variant="outline" onClick={() => handlePayment('Kartu')}><CreditCard className="mr-2 h-4 w-4"/>Kartu</Button>
             </div>
          </CardFooter>
        </Card>
      </div>

       <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><ReceiptText /> Struk Pembayaran</DialogTitle>
            <DialogDescription>
              Ini adalah simulasi struk untuk trainee.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 text-sm">
            <div className="text-center mb-4">
                <h4 className="font-bold">Rajin Company</h4>
                <p className="text-xs">Mode Latihan Kasir</p>
                <p className="text-xs">{new Date().toLocaleString('id-ID')}</p>
            </div>
            <Separator className="my-2 border-dashed"/>
             {lastOrder.map(item => (
                <div key={item.id} className="flex justify-between">
                    <div>
                        <p>{item.name}</p>
                        <p className="text-muted-foreground">{item.quantity} x {formatCurrency(item.price)}</p>
                    </div>
                    <p>{formatCurrency(item.price * item.quantity)}</p>
                </div>
             ))}
            <Separator className="my-2 border-dashed"/>
            <div className="flex justify-between font-bold">
                <p>TOTAL</p>
                <p>{formatCurrency(lastOrder.reduce((sum, item) => sum + item.price * item.quantity, 0))}</p>
            </div>
             <p className="text-center text-xs text-muted-foreground mt-4">Terima kasih!</p>
          </div>
          <DialogFooter>
            <Button onClick={handleNewOrder} className="w-full">
                <Undo2 className="mr-2 h-4 w-4" /> Pesanan Baru
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}

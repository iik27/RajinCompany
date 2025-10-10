'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Wallet, Landmark, CreditCard, QrCode } from 'lucide-react';
import React from 'react';

const paymentMethods = [
  { id: 'cash', name: 'Tunai', icon: Wallet, enabled: true },
  { id: 'qris', name: 'QRIS', icon: QrCode, enabled: true },
  { id: 'debit', name: 'Kartu Debit', icon: CreditCard, enabled: true },
  { id: 'credit', name: 'Kartu Kredit', icon: Landmark, enabled: false },
];

export default function PosPaymentManagement() {
  const [methods, setMethods] = React.useState(paymentMethods);

  const handleToggle = (id: string) => {
    setMethods(prevMethods =>
      prevMethods.map(method =>
        method.id === id ? { ...method, enabled: !method.enabled } : method
      )
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Method Configuration</CardTitle>
        <CardDescription>Enable or disable payment methods accepted at the POS.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {methods.map(method => {
            const Icon = method.icon;
            return (
              <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-muted-foreground" />
                  <Label htmlFor={`payment-${method.id}`} className="font-medium text-sm">
                    {method.name}
                  </Label>
                </div>
                <Switch
                  id={`payment-${method.id}`}
                  checked={method.enabled}
                  onCheckedChange={() => handleToggle(method.id)}
                />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

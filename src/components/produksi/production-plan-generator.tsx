'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';

const formSchema = z.object({
  salesData: z.string().min(10, 'Please provide sales data.'),
  orderSchedule: z.string().optional(),
});

const defaultValues = {
  salesData: 'Penjualan Roti Coklat 7 hari terakhir: 120, 150, 130, 250, 300, 110, 140. Penjualan Es Krim: stabil 50 liter/hari.',
  orderSchedule: 'Pesanan masuk untuk 3 hari ke depan: #PO-0801 Roti Coklat (x50), #PO-0802 Roti Keju (x100).',
}

export default function ProductionPlanGenerator() {
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsPending(true);
    setResult('');
    console.log("Generating production plan with:", values);
    // In a real app, you would call your AI flow here.
    // e.g., const response = await generateProductionPlan(values);
    
    // Simulate AI response
    setTimeout(() => {
        setResult(`**Rekomendasi Rencana Produksi untuk 3 Hari ke Depan:**

**Roti Coklat:**
- **Hari 1:** Produksi **200 pcs**. (150 rata-rata harian + 50 untuk #PO-0801).
- **Hari 2:** Produksi **180 pcs**. (Mempertimbangkan tren akhir pekan).
- **Hari 3:** Produksi **150 pcs**. (Kembali ke rata-rata).

**Roti Keju:**
- **Hari 1:** Produksi **100 pcs**. (Untuk memenuhi #PO-0802).
- **Hari 2 & 3:** Tidak ada produksi terjadwal, monitor stok.

**Es Krim:**
- Produksi **50 liter/hari** secara konsisten sesuai rata-rata penjualan.

**Alasan:** Prediksi didasarkan pada kombinasi rata-rata penjualan harian dan pesanan yang sudah masuk untuk mengoptimalkan stok dan menghindari kelebihan produksi.`);
        setIsPending(false);
    }, 2000);
  }

  return (
    <Card className="shadow-sm">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardHeader>
            <CardTitle>Automatic Production Plan (MRP-Lite)</CardTitle>
            <CardDescription>Predict production needs based on sales data and orders.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FormField control={form.control} name="salesData" render={({ field }) => (
              <FormItem>
                <FormLabel>Sales Data (Last 7 Days)</FormLabel>
                <FormControl><Textarea placeholder="Enter sales data..." {...field} className="min-h-[80px]" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="orderSchedule" render={({ field }) => (
              <FormItem>
                <FormLabel>Incoming Order Schedule (Optional)</FormLabel>
                <FormControl><Textarea placeholder="Enter upcoming confirmed orders..." {...field} className="min-h-[80px]" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
             <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating Plan...
                    </>
                ) : (
                    <>
                        <BrainCircuit className="mr-2 h-4 w-4" />
                        Generate Production Plan
                    </>
                )}
            </Button>
          </CardContent>
        </form>
      </Form>
      {(isPending || result) && (
        <CardContent>
            <CardHeader className='p-0 mb-4'>
                <CardTitle className='flex items-center gap-2 text-base'>
                    <Sparkles className='h-4 w-4 text-primary' />
                    AI Production Recommendation
                </CardTitle>
            </CardHeader>
            {isPending && (
                 <div className="space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-full"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
                </div>
            )}
            {result && (
                 <div className="text-sm whitespace-pre-wrap font-mono bg-muted/50 p-4 rounded-md">{result}</div>
            )}
        </CardContent>
      )}
    </Card>
  );
}

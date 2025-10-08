'use client';

import { getRecommendations } from '@/app/inventory/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { BrainCircuit, Loader2, Sparkles, ThumbsDown } from 'lucide-react';
import React, { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  historicalData: z.string().min(10, { message: 'Please provide some historical data.' }),
  currentStockLevels: z.string().min(10, { message: 'Please provide current stock levels.' }),
  leadTimes: z.string().min(10, { message: 'Please provide lead times.' }),
  storageCapacities: z.string().min(10, { message: 'Please provide storage capacities.' }),
});

const initialState = {
  data: null,
  error: null,
  message: '',
};

const defaultValues = {
  historicalData: `Roti Coklat: 1000 pcs/minggu avg sales, peak sales di akhir pekan.
Ice Cream Vanilla: 500 liter/minggu avg.
Bahan Tambahan Keju: 200 pesanan/minggu.`,
  currentStockLevels: `Tepung Terigu: 50kg (5kg mendekati kadaluarsa).
Gula: 20kg.
Coklat Batang: 30kg.
Susu Bubuk: 15kg.`,
  leadTimes: `Tepung Terigu: 3 hari.
Gula: 2 hari.
Coklat Batang: 4 hari.
Susu Bubuk: 3 hari.`,
  storageCapacities: `Area Kering: 500kg.
Chiller: 200kg.
Freezer: 1000 liter.`,
}

export default function RecommendationClient() {
  const [state, formAction, isPending] = useActionState(getRecommendations, initialState);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="shadow-sm">
        <Form {...form}>
          <form action={formAction} className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Generate Recommendations</CardTitle>
              <CardDescription>Provide inventory data to get AI-powered stock level suggestions.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 flex-1">
              <FormField control={form.control} name="historicalData" render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Data</FormLabel>
                  <FormControl><Textarea placeholder="Enter historical production and sales data" {...field} className="min-h-[100px]" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="currentStockLevels" render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Stock Levels</FormLabel>
                  <FormControl><Textarea placeholder="Enter current raw material stock levels" {...field} className="min-h-[100px]" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="leadTimes" render={({ field }) => (
                <FormItem>
                  <FormLabel>Procurement Lead Times</FormLabel>
                  <FormControl><Textarea placeholder="Enter lead times for each material" {...field} className="min-h-[100px]" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="storageCapacities" render={({ field }) => (
                <FormItem>
                  <FormLabel>Storage Capacities</FormLabel>
                  <FormControl><Textarea placeholder="Enter storage capacity for each material" {...field} className="min-h-[100px]" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isPending}>
                  {isPending ? (
                      <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                      </>
                  ) : (
                      <>
                          <BrainCircuit className="mr-2 h-4 w-4" />
                          Generate Recommendations
                      </>
                  )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="space-y-8">
        {isPending && !state.data && (
             <Card className="shadow-sm flex flex-col items-center justify-center min-h-[300px] text-center">
                <CardContent className="flex flex-col items-center justify-center gap-4 p-6">
                    <Loader2 className="h-12 w-12 text-primary animate-spin" />
                    <h3 className="text-xl font-semibold mt-4">Generating Insights...</h3>
                    <p className="text-muted-foreground">The AI is analyzing your data. Please wait a moment.</p>
                </CardContent>
            </Card>
        )}
        
        {!isPending && state.error && (
            <Alert variant="destructive">
                <ThumbsDown className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}

        {!isPending && !state.data && !state.error && (
            <Card className="shadow-sm flex flex-col items-center justify-center min-h-[300px] text-center">
                <CardContent className="flex flex-col items-center justify-center gap-4 p-6">
                    <div className="p-4 rounded-full bg-primary/10">
                        <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Awaiting Your Data</h3>
                    <p className="text-muted-foreground">Fill out the form to generate your personalized stock recommendations.</p>
                </CardContent>
            </Card>
        )}

        {!isPending && state.data && (
            <>
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Recommended Stock Levels</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap">{state.data.recommendedStockLevels}</p>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Materials About to Expire</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap">{state.data.materialsAboutToExpire}</p>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm bg-primary/5">
                    <CardHeader>
                        <CardTitle>Reasoning</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap text-sm text-foreground/80">{state.data.reasons}</p>
                    </CardContent>
                </Card>
            </>
        )}
      </div>
    </div>
  );
}

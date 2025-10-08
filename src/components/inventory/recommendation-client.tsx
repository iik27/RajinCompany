'use client';

import { getRecommendations } from '@/app/inventory/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { BrainCircuit, Loader2, Sparkles, ThumbsDown } from 'lucide-react';
import { useFormState } from 'react-dom';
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
  historicalData: `Kain Katun: 5000m/month avg sales, peak sales in June-July.
Benang Jahit: 2000 spools/month avg.
Kancing Baju: 10000 pcs/month avg.`,
  currentStockLevels: `Kain Katun: 2000m (50m expires in 1 week).
Benang Jahit: 500 spools.
Kancing Baju: 15000 pcs.`,
  leadTimes: `Kain Katun: 2 weeks.
Benang Jahit: 1 week.
Kancing Baju: 3 days.`,
  storageCapacities: `Kain Katun: 10000m.
Benang Jahit: 5000 spools.
Kancing Baju: 50000 pcs.`,
}

export default function RecommendationClient() {
  const [state, formAction] = useFormState(getRecommendations, initialState);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="shadow-sm">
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
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      <div className="space-y-8">
        {state.error && (
            <Alert variant="destructive">
                <ThumbsDown className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}

        {!state.data && !state.error && (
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

        {state.data && (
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

function SubmitButton() {
    // pending is not available in useFormState for server components
    // so we can't use it.
    // We'll have to find another way to show a loading indicator.
    // For now we'll just show the button.
    const [pending, setPending] = React.useState(false);

    React.useEffect(() => {
        if (document.forms[0]) {
            document.forms[0].addEventListener('submit', () => setPending(true));
        }
    }, [])

    return (
        <Button type="submit" className="w-full" disabled={pending}>
            {pending ? (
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
    )
}

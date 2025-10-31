'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Info, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '../ui/tooltip';

const formSchema = z.object({
  amount: z.coerce.number().positive('Amount must be a positive number.'),
  purpose: z.string().min(10, 'Purpose must be at least 10 characters long.'),
});

export default function FundingRequestForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      purpose: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log('Funding Request Submitted:', values);
    toast({
      title: 'Request Sent!',
      description: `Your funding request for Rp ${values.amount.toLocaleString()} has been sent to the Finance division.`,
    });
    form.reset();
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex-row items-start justify-between">
        <div>
            <CardTitle>Request Funding</CardTitle>
            <CardDescription>Submit a funding request to the Finance division.</CardDescription>
        </div>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Info className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="text-sm text-muted-foreground">
                        No previous record.
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-4">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount (Rp)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 5000000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="purpose"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Purpose of Funding</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Purchase of new equipment for Q4"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              <Send className="mr-2 h-4 w-4" />
              Send Request
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

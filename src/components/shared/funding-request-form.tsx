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
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';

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
      <CardHeader>
        <CardTitle>Request Funding</CardTitle>
        <CardDescription>Submit a funding request to the Finance division.</CardDescription>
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

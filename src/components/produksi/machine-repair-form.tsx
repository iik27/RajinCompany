'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Wrench } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select';

const formSchema = z.object({
  machineName: z.string().nonempty('Machine name is required'),
  issueDescription: z.string().min(10, 'Please provide a detailed issue description.'),
  urgency: z.string().nonempty('Urgency level is required'),
});

const machines = ['Oven', 'Mixer', 'Dough Sheeter', 'Freezer'];
const urgencyLevels = ['Low', 'Medium', 'High', 'Critical'];

export default function MachineRepairForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      machineName: '',
      issueDescription: '',
      urgency: 'Medium',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log('Machine Repair Request:', values);
    toast({
      title: 'Repair Ticket Sent!',
      description: `A request to repair the ${values.machineName} has been sent.`,
    });
    form.reset();
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Machine Repair Request</CardTitle>
        <CardDescription>Report a problem with a production machine.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-4">
             <FormField
                control={form.control}
                name="machineName"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Machine Name</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select a machine..." /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {machines.map(machine => (
                                    <SelectItem key={machine} value={machine}>{machine}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
              control={form.control}
              name="issueDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Issue Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Oven temperature is not stable..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="urgency"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Urgency Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select urgency..." /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {urgencyLevels.map(level => (
                                    <SelectItem key={level} value={level}>{level}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              <Wrench className="mr-2 h-4 w-4" />
              Submit Repair Ticket
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

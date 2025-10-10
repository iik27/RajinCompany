'use client';

import { useAuth } from '@/contexts/auth-context';
import type { UserRole } from '@/lib/auth';
import { users } from '@/lib/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { LogIn } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

const FormSchema = z.object({
  role: z.string().nonempty({ message: 'Please select a role.' }),
});

export function LoginForm() {
  const { login } = useAuth();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    login(data.role as UserRole);
  }

  return (
    <Card className={cn(
      "shadow-2xl transition-all",
      "bg-card/60 backdrop-blur-xl border-card-foreground/10"
    )}>
      <CardHeader>
        <CardTitle className="text-2xl text-card-foreground">Sign In</CardTitle>
        <CardDescription>Choose a user role to continue.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User Role</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-background/70">
                        <SelectValue placeholder="Select a role..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {users.map((user) => (
                        <SelectItem key={user.role} value={user.role} className="cursor-pointer">
                          {user.role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full text-lg py-6 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20">
              <LogIn className="mr-2 h-5 w-5" />
              Sign In
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

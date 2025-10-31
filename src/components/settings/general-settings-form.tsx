'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Info, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Textarea } from "../ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"

const formSchema = z.object({
  companyName: z.string().min(3, "Company name is too short"),
  address: z.string().min(10, "Address is too short"),
  contactEmail: z.string().email("Invalid email address"),
  contactPhone: z.string().min(10, "Invalid phone number"),
})

export default function GeneralSettingsForm() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            companyName: "Rajin Company",
            address: "Jl. Jend. Sudirman No. 123, Jakarta Pusat, Indonesia",
            contactEmail: "contact@rajin.co.id",
            contactPhone: "+62 21 1234 5678",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("General Settings Updated:", values)
        toast({
            title: "Settings Saved!",
            description: "Your company's general settings have been updated.",
        })
    }

    return (
        <Card>
            <CardHeader className="flex-row items-start justify-between">
                <div>
                    <CardTitle>General Company Settings</CardTitle>
                    <CardDescription>Manage your company's basic information.</CardDescription>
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
                                Last Updated by <span className="font-semibold text-foreground">Admin User</span> on 2024-07-28
                            </p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="grid gap-6">
                        <FormField control={form.control} name="companyName" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Company Name</FormLabel>
                                <FormControl><Input placeholder="Your Company Name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="address" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Company Address</FormLabel>
                                <FormControl><Textarea placeholder="Your company's full address" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <FormField control={form.control} name="contactEmail" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Email</FormLabel>
                                    <FormControl><Input type="email" placeholder="e.g., contact@company.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="contactPhone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Phone</FormLabel>
                                    <FormControl><Input placeholder="e.g., +62 21 1234 5678" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="ml-auto">
                            <Save className="mr-2 h-4 w-4" />
                            Save Settings
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}

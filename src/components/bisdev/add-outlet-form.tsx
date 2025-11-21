'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CalendarIcon, Info, PlusCircle } from "lucide-react"
import { DatePicker } from "../ui/date-picker"
import { useToast } from "@/hooks/use-toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"

const formSchema = z.object({
  outletName: z.string().min(3, "Outlet name must be at least 3 characters"),
  address: z.string().min(10, "Address is too short"),
  partnerOwner: z.string().min(3, "Partner name is too short"),
  partnershipFee: z.coerce.number().positive("Partnership fee must be a positive number"),
  installationDate: z.date({ required_error: "Installation date is required."}),
  trainingDate: z.date({ required_error: "Training date is required."}),
  grandOpeningDate: z.date({ required_error: "Grand opening date is required."}),
})

export default function AddOutletForm() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            outletName: "",
            address: "",
            partnerOwner: "",
            partnershipFee: 0,
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("New Outlet Data:", values)
        // Handle form submission, e.g., send to an API
        toast({
            title: "Outlet Added!",
            description: `New outlet "${values.outletName}" has been successfully registered.`,
        })
        form.reset();
    }

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex-row items-start justify-between">
                <div>
                    <CardTitle>Add New Outlet</CardTitle>
                    <CardDescription>Fill in the details to register a new franchise outlet.</CardDescription>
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
                    <CardContent className="grid gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="outletName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Outlet Name</FormLabel>
                                    <FormControl><Input placeholder="e.g., Outlet Jakarta Selatan" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="address" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Address</FormLabel>
                                    <FormControl><Input placeholder="e.g., Jl. Jend. Sudirman No. 123, Jakarta" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <FormField control={form.control} name="partnerOwner" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Partner / Owner</FormLabel>
                                    <FormControl><Input placeholder="e.g., Budi Santoso" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="partnershipFee" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Partnership Fee (Rp)</FormLabel>
                                    <FormControl><Input type="number" placeholder="e.g., 100000000" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormField
                                control={form.control}
                                name="installationDate"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <FormLabel>Installation Date (Warehouse)</FormLabel>
                                        <DatePicker field={field} placeholder="Pick installation date" />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="trainingDate"
                                render={({ field }) => (
                                     <FormItem className="flex flex-col">
                                        <FormLabel>Training Date (Trainer)</FormLabel>
                                        <DatePicker field={field} placeholder="Pick training date" />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="grandOpeningDate"
                                render={({ field }) => (
                                     <FormItem className="flex flex-col">
                                        <FormLabel>Grand Opening Date</FormLabel>
                                        <DatePicker field={field} placeholder="Pick grand opening date" />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="ml-auto">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Outlet
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}

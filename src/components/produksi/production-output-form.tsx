'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CheckCircle, Info } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { DatePicker } from "../ui/date-picker"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"

const productTypes = [
    { id: 'roti', label: 'Roti' },
    { id: 'ice-cream', label: 'Ice Cream' },
]

const rotiVariants = [
    { id: 'roti-coklat', label: 'Roti Coklat' },
    { id: 'roti-original', label: 'Roti Original' },
    { id: 'roti-keju', label: 'Roti Keju' },
    { id: 'roti-pandan-butter', label: 'Roti Pandan Butter' },
    { id: 'roti-pandan-coklat', label: 'Roti Pandan Coklat' },
    { id: 'roti-vanila', label: 'Roti Vanila' },
    { id: 'roti-pisang', label: 'Roti Pisang' },
]

const iceCreamVariants = [
    { id: 'ice-cream-coklat', label: 'Ice Cream Coklat' },
    { id: 'ice-cream-vanila', label: 'Ice Cream Vanila' },
]

const formSchema = z.object({
  productType: z.string().nonempty({ message: 'Product type is required' }),
  productVariant: z.string().nonempty({ message: 'Product variant is required' }),
  batchNumber: z.string().min(1, "Batch number is required"),
  quantity: z.coerce.number().positive("Quantity must be positive"),
  expiryDate: z.date({ required_error: "Expiry date is required."}),
})

export default function ProductionOutputForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            productType: "",
            productVariant: "",
            batchNumber: "",
            quantity: 100,
        },
    })

    const productType = form.watch("productType");

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        // Handle form submission
    }

    const variants = productType === 'roti' ? rotiVariants : productType === 'ice-cream' ? iceCreamVariants : [];

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex-row items-start justify-between">
                <div>
                    <CardTitle>Record Production Output</CardTitle>
                    <CardDescription>Log newly finished products with batch and expiry.</CardDescription>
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
                         <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="productType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Product Type</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select type..." /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {productTypes.map(type => (
                                                    <SelectItem key={type.id} value={type.id}>{type.label}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {productType && (
                                <FormField
                                    control={form.control}
                                    name="productVariant"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Product Variant</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger><SelectValue placeholder="Select variant..." /></SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {variants.map(variant => (
                                                        <SelectItem key={variant.id} value={variant.id}>{variant.label}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <FormField control={form.control} name="batchNumber" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Batch Number</FormLabel>
                                    <FormControl><Input placeholder="e.g., B-240715-01" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="quantity" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Quantity (pcs)</FormLabel>
                                    <FormControl><Input type="number" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <FormField
                            control={form.control}
                            name="expiryDate"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Expiry Date</FormLabel>
                                    <DatePicker field={field} placeholder="Pick expiry date" />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Record Output
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}

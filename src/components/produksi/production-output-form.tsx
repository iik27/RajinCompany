'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

const formSchema = z.object({
  productName: z.string().min(2, "Product name is too short"),
  batchNumber: z.string().min(1, "Batch number is required"),
  quantity: z.coerce.number().positive("Quantity must be positive"),
})

export default function ProductionOutputForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            productName: "",
            batchNumber: "",
            quantity: 0,
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        // Handle form submission
    }

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Record Production Output</CardTitle>
                <CardDescription>Log newly finished products.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="grid gap-4">
                        <FormField control={form.control} name="productName" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Product Name</FormLabel>
                                <FormControl><Input placeholder="e.g., Kemeja Lengan Panjang" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="batchNumber" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Batch Number</FormLabel>
                                    <FormControl><Input placeholder="e.g., BATCH-001" {...field} /></FormControl>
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

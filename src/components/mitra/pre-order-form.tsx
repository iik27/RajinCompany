'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Checkbox } from "../ui/checkbox"
import { Textarea } from "../ui/textarea"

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

const addons = [
    { id: 'keju', label: 'Extra Keju' },
    { id: 'coklat-chip', label: 'Choco Chip Topping' },
    { id: 'kacang', label: 'Taburan Kacang' },
    { id: 'sprinkle', label: 'Sprinkle Warna-warni' },
]

const formSchema = z.object({
  productType: z.string().nonempty({ message: 'Product type is required' }),
  productVariant: z.string().nonempty({ message: 'Product variant is required' }),
  quantity: z.coerce.number().positive("Quantity must be positive"),
  addons: z.array(z.string()).optional(),
  notes: z.string().optional(),
})

export default function PreOrderForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            productType: "",
            productVariant: "",
            quantity: 10,
            addons: [],
            notes: "",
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
            <CardHeader>
                <CardTitle>Create Pre-Order</CardTitle>
                <CardDescription>Place an order for upcoming production.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="grid gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="productType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Product Type</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select a product type..." /></SelectTrigger>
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
                            <FormField
                                control={form.control}
                                name="productVariant"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Product Variant</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!productType}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select a variant..." /></SelectTrigger>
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
                            name="addons"
                            render={() => (
                                <FormItem>
                                    <div className="mb-4">
                                        <FormLabel className="text-base">Add-ons (optional)</FormLabel>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {addons.map((item) => (
                                        <FormField
                                        key={item.id}
                                        control={form.control}
                                        name="addons"
                                        render={({ field }) => {
                                            return (
                                            <FormItem
                                                key={item.id}
                                                className="flex flex-row items-start space-x-3 space-y-0"
                                            >
                                                <FormControl>
                                                <Checkbox
                                                    checked={field.value?.includes(item.id)}
                                                    onCheckedChange={(checked) => {
                                                    return checked
                                                        ? field.onChange([...(field.value ?? []), item.id])
                                                        : field.onChange(
                                                            field.value?.filter(
                                                            (value) => value !== item.id
                                                            )
                                                        )
                                                    }}
                                                />
                                                </FormControl>
                                                <FormLabel className="font-normal">
                                                {item.label}
                                                </FormLabel>
                                            </FormItem>
                                            )
                                        }}
                                        />
                                    ))}
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField control={form.control} name="notes" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Notes (optional)</FormLabel>
                                <FormControl><Textarea placeholder="Any special requests or notes for this order?" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full md:w-auto ml-auto">
                            <Send className="mr-2 h-4 w-4" />
                            Submit Pre-Order
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}

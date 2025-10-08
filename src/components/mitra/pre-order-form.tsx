'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { PlusCircle, Send, Trash2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Checkbox } from "../ui/checkbox"
import { Textarea } from "../ui/textarea"
import React from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Badge } from "../ui/badge"
import { useToast } from "@/hooks/use-toast"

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

type OrderItem = z.infer<typeof formSchema> & { id: string };

export default function PreOrderForm() {
    const [cart, setCart] = React.useState<OrderItem[]>([]);
    const { toast } = useToast();
    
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

    function handleAddItem(values: z.infer<typeof formSchema>) {
        const newItem: OrderItem = { ...values, id: Date.now().toString() };
        setCart(prevCart => [...prevCart, newItem]);
        form.reset({
            productType: values.productType, // keep product type
            productVariant: "",
            quantity: 10,
            addons: [],
            notes: ""
        });
    }

    function handleRemoveItem(itemId: string) {
        setCart(prevCart => prevCart.filter(item => item.id !== itemId));
    }

    function handleFinalSubmit() {
        console.log("Final Order Submitted:", cart);
        // In a real app, you'd send this data to an API
        toast({
            title: "Pre-Order Submitted!",
            description: `Your order with ${cart.length} item(s) has been sent for approval.`,
        })
        setCart([]); // Clear cart after submission
    }
    
    const variants = productType === 'roti' ? rotiVariants : productType === 'ice-cream' ? iceCreamVariants : [];
    
    const getLabelById = (id: string, list: {id: string, label: string}[]) => {
        return list.find(item => item.id === id)?.label ?? id;
    }

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Create Pre-Order</CardTitle>
                <CardDescription>Add products to the cart and submit your order.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleAddItem)}>
                    <CardContent className="grid gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="productType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Product Type</FormLabel>
                                        <Select onValueChange={(value) => { field.onChange(value); form.reset({ ...form.getValues(), productType: value, productVariant: '' }); }} defaultValue={field.value}>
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
                                        <Select onValueChange={field.onChange} value={field.value} disabled={!productType}>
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
                                <FormControl><Textarea placeholder="Any special requests or notes for this item?" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="flex justify-end">
                            <Button type="submit">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add to Cart
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Form>

            {cart.length > 0 && (
                <div className="px-6 pb-6">
                    <h3 className="text-lg font-medium mb-4">Order Cart</h3>
                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Add-ons</TableHead>
                                    <TableHead><span className="sr-only">Actions</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cart.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <div className="font-medium">{getLabelById(item.productVariant, [...rotiVariants, ...iceCreamVariants])}</div>
                                            <div className="text-sm text-muted-foreground">{getLabelById(item.productType, productTypes)}</div>
                                        </TableCell>
                                        <TableCell>{item.quantity}</TableCell>
                                        <TableCell className="max-w-[200px] truncate">
                                            {item.addons && item.addons.length > 0 
                                                ? item.addons.map(addonId => (
                                                    <Badge key={addonId} variant="outline" className="mr-1 mb-1">{getLabelById(addonId, addons)}</Badge>
                                                  ))
                                                : '-'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            )}

            <CardFooter>
                <Button onClick={handleFinalSubmit} className="w-full md:w-auto ml-auto" disabled={cart.length === 0}>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Pre-Order ({cart.length} items)
                </Button>
            </CardFooter>
        </Card>
    )
}

'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowUp, ArrowDown } from "lucide-react"

const salesData = [
    { rank: 1, outlet: 'Outlet Jakarta Pusat', weeklySales: 'Rp 35.5M', margin: '18%', trend: 'up' },
    { rank: 2, outlet: 'Outlet Surabaya Barat', weeklySales: 'Rp 32.1M', margin: '17.5%', trend: 'up' },
    { rank: 3, outlet: 'Outlet Bandung Kota', weeklySales: 'Rp 28.9M', margin: '19%', trend: 'down' },
    { rank: 4, outlet: 'Kopi Kenangan Flagship', weeklySales: 'Rp 25.0M', margin: '20%', trend: 'up' },
    { rank: 5, outlet: 'Cafe Bahagia', weeklySales: 'Rp 22.5M', margin: '16%', trend: 'down' },
]

export default function OutletSalesAnalysis() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Outlet Sales Ranking</CardTitle>
                <CardDescription>Weekly sales performance and margin analysis per outlet.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rank</TableHead>
                            <TableHead>Outlet</TableHead>
                            <TableHead>Weekly Sales</TableHead>
                            <TableHead className="text-right">Margin</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {salesData.map((data) => (
                             <TableRow key={data.rank}>
                                <TableCell className="font-bold text-lg">{data.rank}</TableCell>
                                <TableCell>{data.outlet}</TableCell>
                                <TableCell className="font-medium">{data.weeklySales}</TableCell>
                                <TableCell className="text-right flex justify-end items-center gap-2">
                                    <span>{data.margin}</span>
                                    {data.trend === 'up' ? <ArrowUp className="h-4 w-4 text-green-600" /> : <ArrowDown className="h-4 w-4 text-red-600" />}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

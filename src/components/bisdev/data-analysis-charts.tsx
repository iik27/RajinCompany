'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Line, LineChart } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const salesData = [
  { month: 'Jan', sales: 4000, production: 2400 },
  { month: 'Feb', sales: 3000, production: 1398 },
  { month: 'Mar', sales: 2000, production: 9800 },
  { month: 'Apr', sales: 2780, production: 3908 },
  { month: 'May', sales: 1890, production: 4800 },
  { month: 'Jun', sales: 2390, production: 3800 },
  { month: 'Jul', sales: 3490, production: 4300 },
];

const chartConfig = {
  sales: {
    label: "Sales",
    color: "hsl(var(--primary))",
  },
  production: {
    label: "Production",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export default function DataAnalysisCharts() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Sales vs Production</CardTitle>
                <CardDescription>Monthly comparison of sales and production units.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <BarChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8}/>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                        <Bar dataKey="production" fill="var(--color-production)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Customer Growth</CardTitle>
                <CardDescription>Customer acquisition over the last 7 months.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <LineChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8}/>
                        <YAxis domain={[0, 10000]} tickLine={false} axisLine={false} tickMargin={8}/>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Line type="monotone" dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} dot={false} />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    </div>
  )
}

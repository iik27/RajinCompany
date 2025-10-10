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
    <Card className="shadow-sm">
        <CardHeader>
            <CardTitle>Sales & Customer Growth</CardTitle>
            <CardDescription>Monthly comparison of key business metrics.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className='h-[250px]'>
                <p className="text-sm font-medium mb-2 text-center">Sales vs Production</p>
                <ChartContainer config={chartConfig} className="w-full h-full">
                    <BarChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12}/>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend iconSize={10} />
                        <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                        <Bar dataKey="production" fill="var(--color-production)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </div>
             <div className='h-[250px]'>
                <p className="text-sm font-medium mb-2 text-center">Customer Acquisition</p>
                <ChartContainer config={chartConfig} className="w-full h-full">
                    <LineChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12}/>
                        <YAxis domain={[0, 10000]} tickLine={false} axisLine={false} tickMargin={8} fontSize={12}/>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend iconSize={10}/>
                        <Line type="monotone" dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} dot={false} />
                    </LineChart>
                </ChartContainer>
            </div>
        </CardContent>
    </Card>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDown, ArrowUp, DollarSign, Scale } from 'lucide-react';

const summaryStats = [
    { title: 'Total Revenue', value: 'Rp 1,250,450,000', icon: ArrowUp, change: '+12.5%', color: 'text-green-600' },
    { title: 'Total Expenses', value: 'Rp 850,150,000', icon: ArrowUp, change: '+5.2%', color: 'text-red-600' },
    { title: 'Net Income', value: 'Rp 400,300,000', icon: DollarSign, change: '+20.1%', color: 'text-primary' },
    { title: 'Budget Variance', value: '- Rp 15,200,000', icon: Scale, change: 'Under budget', color: 'text-blue-600' },
]

export default function FinancialSummary() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {summaryStats.map((stat, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className={`text-xs ${stat.color}`}>{stat.change}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

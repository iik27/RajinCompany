import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, Truck, Boxes } from 'lucide-react';

const stats = [
    { title: 'Total Revenue', value: 'Rp 1,250,450,000', icon: DollarSign, change: '+12.5%' },
    { title: 'Total Customers', value: '1,204', icon: Users, change: '+8.2%' },
    { title: 'Deliveries Today', value: '42', icon: Truck, change: '-2' },
    { title: 'Items Produced', value: '5,890', icon: Boxes, change: '+201' },
]

export default function OverviewStats() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

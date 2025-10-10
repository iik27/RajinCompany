import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';

const budgetData = [
    { division: 'Produksi', allocated: 250, spent: 210, currency: 'Juta' },
    { division: 'Logistik', allocated: 150, spent: 135, currency: 'Juta' },
    { division: 'Bisdev', allocated: 200, spent: 215, currency: 'Juta' },
    { division: 'Marketing', allocated: 180, spent: 170, currency: 'Juta' },
]

export default function BudgetTracking() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Budget Control</CardTitle>
                <CardDescription>Departmental budget vs actual spending.</CardDescription>
            </CardHeader>
            <CardContent>
                {budgetData.map(item => {
                    const percentage = (item.spent / item.allocated) * 100;
                    return (
                        <div key={item.division} className="mb-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium">{item.division}</span>
                                <span className="text-xs text-muted-foreground">
                                    Rp{item.spent}{item.currency} / Rp{item.allocated}{item.currency}
                                </span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                             {percentage > 100 && (
                                <p className="text-xs text-red-600 mt-1">Over budget by Rp{item.spent - item.allocated}{item.currency}</p>
                            )}
                        </div>
                    )
                })}
            </CardContent>
        </Card>
    )
}

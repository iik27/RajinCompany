import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '../ui/scroll-area';

const batches = [
    { id: '#PO-0751', mitra: 'Mitra Cafe ABC', item: 'Roti Coklat', batch: 'B-240715-01', expiry: '2024-07-22', status: 'In Production' },
    { id: '#PO-0750', mitra: 'Mitra Kopi XYZ', item: 'Ice Cream Vanilla', batch: 'B-240714-03', expiry: '2025-01-14', status: 'Ready for QC' },
    { id: '#PO-0749', mitra: 'Mitra Warung Jaya', item: 'Roti Keju', batch: 'B-240714-01', expiry: '2024-07-21', status: 'Stored' },
    { id: '#PO-0748', mitra: 'Mitra Sejahtera', item: 'Roti Original', batch: 'B-240713-05', expiry: '2024-07-20', status: 'Quality Checked' },
    { id: '#PO-0747', mitra: 'Cafe Kenangan', item: 'Roti Pisang', batch: 'B-240712-02', expiry: '2024-07-19', status: 'Completed' },
];

export default function ProductionTracking() {
    const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
        switch (status) {
            case 'In Production': return 'secondary';
            case 'Ready for QC': return 'default';
            case 'Quality Checked': return 'default';
            case 'Stored': return 'outline';
            case 'Completed': return 'secondary';
            default: return 'outline';
        }
    }

    const getStatusClass = (status: string) => {
        if (status === 'Ready for QC') return 'bg-yellow-500 text-white border-yellow-500';
        if (status === 'Quality Checked') return 'bg-green-600 text-white border-green-600';
        return '';
    }

    return (
        <ScrollArea className="h-[250px] border rounded-md">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Batch</TableHead>
                        <TableHead>Item</TableHead>
                        <TableHead>Tujuan</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {batches.map((batch) => (
                        <TableRow key={batch.id}>
                            <TableCell className="font-medium">{batch.batch}</TableCell>
                            <TableCell>{batch.item}</TableCell>
                            <TableCell>{batch.mitra}</TableCell>
                            <TableCell>
                                <Badge 
                                    variant={getStatusVariant(batch.status)}
                                    className={getStatusClass(batch.status)}
                                >
                                    {batch.status}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </ScrollArea>
    )
}

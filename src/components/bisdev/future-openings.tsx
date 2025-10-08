'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

const futureOutlets = [
    { id: 'FUT-001', location: 'Semarang, Jawa Tengah', targetDate: '2024-09-15', status: 'Site Survey' },
    { id: 'FUT-002', location: 'Makassar, Sulawesi Selatan', targetDate: '2024-10-20', status: 'Negotiation' },
    { id: 'FUT-003', location: 'Yogyakarta, DIY', targetDate: '2024-11-01', status: 'Onboarding' },
    { id: 'FUT-004', location: 'Bali, Denpasar', targetDate: '2025-01-10', status: 'Planning' },
]

export default function FutureOpenings() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Future Outlet Openings</CardTitle>
                <CardDescription>Tracking progress for upcoming franchise outlets.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                {futureOutlets.map((outlet) => (
                    <div key={outlet.id} className="flex items-start justify-between gap-4 p-3 rounded-lg border">
                        <div className="flex-1 space-y-1">
                            <p className="font-medium flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground"/> {outlet.location}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4"/> Target: {outlet.targetDate}</p>
                        </div>
                        <Badge variant="outline">{outlet.status}</Badge>
                    </div>
                ))}
                </div>
            </CardContent>
        </Card>
    )
}

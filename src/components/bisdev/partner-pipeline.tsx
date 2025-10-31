'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, User, Download } from "lucide-react"
import { Button } from "../ui/button"

const pipelineProspects = [
    { id: 'FUT-001', location: 'Semarang, Jawa Tengah', contact: 'Rina Wijaya', targetDate: '2024-09-15', status: 'Negotiation' },
    { id: 'FUT-002', location: 'Makassar, Sulawesi Selatan', contact: 'Ahmad Faisal', targetDate: '2024-10-20', status: 'Follow Up' },
    { id: 'FUT-003', location: 'Yogyakarta, DIY', contact: 'Siti Hartono', targetDate: '2024-11-01', status: 'Deal' },
    { id: 'FUT-004', location: 'Bali, Denpasar', contact: 'I Gede Wira', targetDate: '2025-01-10', status: 'Prospect' },
]

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Deal': return 'secondary';
        case 'Negotiation': return 'default';
        case 'Follow Up': return 'outline';
        case 'Prospect': return 'destructive';
        default: return 'outline';
    }
}

export default function PartnerPipeline() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Partner Pipeline</CardTitle>
                    <CardDescription>Tracking potential franchise partners.</CardDescription>
                </div>
                 <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                {pipelineProspects.map((prospect) => (
                    <div key={prospect.id} className="flex items-start justify-between gap-4 p-3 rounded-lg border">
                        <div className="flex-1 space-y-1">
                            <p className="font-medium flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground"/> {prospect.location}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-2"><User className="h-4 w-4"/> {prospect.contact}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4"/> Target: {prospect.targetDate}</p>
                        </div>
                        <Badge variant={getStatusBadge(prospect.status)}>{prospect.status}</Badge>
                    </div>
                ))}
                </div>
            </CardContent>
        </Card>
    )
}

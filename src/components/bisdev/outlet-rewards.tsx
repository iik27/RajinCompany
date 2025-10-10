'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Gift, Bell } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const rewardsData = [
  { outlet: 'Outlet Jakarta Pusat', points: 1250, rank: 1, tier: 'Gold' },
  { outlet: 'Outlet Surabaya Barat', points: 1180, rank: 2, tier: 'Gold' },
  { outlet: 'Outlet Bandung Kota', points: 980, rank: 3, tier: 'Silver' },
];

const contractWarnings = [
    { outlet: 'Outlet Medan Baru', daysLeft: 85 },
]

export default function OutletRewards() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Outlet Rewards & Alerts</CardTitle>
        <CardDescription>Performance points and important notifications.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {contractWarnings.map(warning => (
             <Alert key={warning.outlet} variant="destructive">
                <Bell className="h-4 w-4" />
                <AlertTitle>Contract Ending Soon!</AlertTitle>
                <AlertDescription>
                    Contract for <strong>{warning.outlet}</strong> will expire in {warning.daysLeft} days.
                </AlertDescription>
            </Alert>
        ))}
        {rewardsData.map((item) => (
          <div key={item.outlet} className="flex items-center justify-between p-3 border rounded-lg">
            <div>
              <p className="font-medium">{item.outlet}</p>
              <p className="text-sm text-muted-foreground">{item.points} Points</p>
            </div>
            <div className="flex items-center gap-2">
                <Badge variant={item.tier === 'Gold' ? 'default' : 'secondary'}>{item.tier}</Badge>
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold">
                    #{item.rank}
                </div>
            </div>
          </div>
        ))}
        
      </CardContent>
    </Card>
  );
}

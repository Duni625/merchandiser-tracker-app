"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ShoppingCart, MapPin, AlertTriangle } from "lucide-react";
import dynamic from 'next/dynamic';
import { useStore } from "@/lib/store";

const Map = dynamic(() => import('@/components/shared/Map'), {
    ssr: false,
    loading: () => <div className="h-[350px] bg-zinc-100 animate-pulse rounded-md" />
});

export default function AdminDashboard() {
    const visits = useStore(state => state.visits);
    const users = useStore(state => state.users);

    // Derive markers from recent visits + active users
    // For demo, we will create a marker for "John Merch" based on his last visit or default
    const lastVisit = visits[visits.length - 1];

    const markers = [
        {
            id: 'u1',
            position: lastVisit?.locationCheckIn ? [lastVisit.locationCheckIn.lat, lastVisit.locationCheckIn.lng] as [number, number] : [6.90, 79.85] as [number, number],
            title: 'John Merch',
            description: lastVisit ? `Checked in at ${new Date(lastVisit.checkInTime).toLocaleTimeString()}` : 'Active • Last seen: 5m ago'
        },
        {
            id: 'o1',
            position: [6.92, 79.86] as [number, number],
            title: 'Fresh Grocers',
            description: 'Outlet • Pending Visit'
        }
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Merchandisers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">+2 from last hour</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{145 + visits.length}</div>
                        <p className="text-xs text-muted-foreground">85% of daily target</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,450</div>
                        <p className="text-xs text-muted-foreground">+15% from yesterday</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Alerts</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">3</div>
                        <p className="text-xs text-muted-foreground">Stockouts detected</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Live Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2 pr-2">
                        <Map height="350px" center={[6.91, 79.855]} zoom={13} markers={markers} />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="bg-blue-100 p-2 rounded-full dark:bg-blue-900">
                                        <Users className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">John Merch checked in</p>
                                        <p className="text-xs text-muted-foreground">Super Mart Colpetty • 2m ago</p>
                                    </div>
                                </div>
                            ))}
                            {visits.map(v => (
                                <div key={v.id} className="flex items-center gap-4">
                                    <div className="bg-green-100 p-2 rounded-full dark:bg-green-900">
                                        <MapPin className="h-4 w-4 text-green-600 dark:text-green-300" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">New Visit Recorded</p>
                                        <p className="text-xs text-muted-foreground">{new Date(v.checkInTime).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

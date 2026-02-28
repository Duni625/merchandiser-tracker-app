"use client";
import { useStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, CheckCircle, Circle } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

export default function RoutePage() {
    const currentUser = useStore(s => s.currentUser);
    const routes = useStore(s => s.routes);
    const outlets = useStore(s => s.outlets);

    const todayRoute = routes.find(r => r.merchandiserId === currentUser?.id);

    const stopsWithInfo = useMemo(() => {
        if (!todayRoute) return [];
        return todayRoute.stops.map(stop => {
            const outlet = outlets.find(o => o.id === stop.outletId);
            return { ...stop, outlet };
        }).sort((a, b) => a.order - b.order);
    }, [todayRoute, outlets]);

    if (!todayRoute) {
        return <div className="p-4 text-center">No route today.</div>;
    }

    return (
        <div className="space-y-4 pb-20">
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Today's Route</h1>
                <Badge variant={todayRoute.status === 'active' ? "default" : "secondary"}>
                    {todayRoute.status?.toUpperCase() || 'PENDING'}
                </Badge>
            </header>

            <div className="text-sm text-muted-foreground">
                {stopsWithInfo.length} Stops • Total Distance: 45km (Est)
            </div>

            <div className="space-y-3">
                {stopsWithInfo.map((stop, index) => (
                    <div key={stop.id} className="relative pl-6 border-l-2 border-zinc-200 dark:border-zinc-800 last:border-0">
                        {/* Timeline dot */}
                        <div className={`absolute -left-[9px] top-4 h-4 w-4 rounded-full border-2 bg-white dark:bg-zinc-950 ${stop.status === 'completed' ? 'border-green-500 bg-green-500' :
                                stop.status === 'in-progress' ? 'border-blue-500 bg-blue-100' : 'border-zinc-300'
                            }`}>
                            {stop.status === 'completed' && <CheckCircle className="h-3 w-3 text-white" />}
                        </div>

                        <Link href={`/mobile/outlet/${stop.outletId}`}>
                            <Card className={`transition-colors active:scale-95 ${stop.status === 'completed' ? 'opacity-70 bg-zinc-50 dark:bg-zinc-900/50' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}>
                                <CardContent className="p-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold">{stop.outlet?.name}</h3>
                                            <p className="text-xs text-muted-foreground mt-1">{stop.outlet?.address}</p>
                                        </div>
                                        <Badge variant="outline" className="text-xs">
                                            {stop.outlet?.category}
                                        </Badge>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-xs font-mono text-muted-foreground">Stop #{stop.order}</span>
                                        {stop.status === 'pending' && (
                                            <Button size="sm" variant="default" className="h-7 text-xs">
                                                Start Visit
                                            </Button>
                                        )}
                                        {stop.status === 'in-progress' && (
                                            <Button size="sm" variant="secondary" className="h-7 text-xs text-blue-600">
                                                Continue
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

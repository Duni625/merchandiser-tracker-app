"use client";
import React, { use, useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MapPin, Navigation, Clock, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OutletDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id: outletId } = use(params); // Unwrapping params using React.use()
    // Actually, let's use use() or just treat as string if we are in Client Component? 
    // In Client Components, params are passed as props, but type might need care.
    // Safe approach: use proper hook or type.

    const outlets = useStore(s => s.outlets);
    const routes = useStore(s => s.routes);
    const currentUser = useStore(s => s.currentUser);
    const checkIn = useStore(s => s.checkIn);

    const [checkingIn, setCheckingIn] = useState(false);

    const outlet = outlets.find(o => o.id === outletId);

    const todayRoute = routes.find(r => r.merchandiserId === currentUser?.id);
    const stop = todayRoute?.stops.find(s => s.outletId === outletId);

    const handleCheckIn = async () => {
        if (!todayRoute) return;
        setCheckingIn(true);

        // Simulate GPS delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Mock Location
        const mockLocation = { lat: outlet?.location.lat || 0, lng: outlet?.location.lng || 0 };

        checkIn(todayRoute.id, outletId as string, mockLocation);
        setCheckingIn(false);

        router.push(`/mobile/visit/${outletId}`); // Redirect to visit flow
    };

    if (!outlet) return <div>Outlet not found</div>;

    return (
        <div className="space-y-6 pb-20">
            <div className="h-48 bg-gray-200 dark:bg-zinc-800 -mx-4 -mt-4 mb-4 relative flex items-center justify-center">
                <MapPin className="h-12 w-12 text-muted-foreground opacity-50" />
                <span className="absolute bottom-2 right-2 text-xs bg-black/50 text-white px-2 py-1 rounded">
                    Map Preview
                </span>
            </div>

            <div>
                <h1 className="text-2xl font-bold">{outlet.name}</h1>
                <p className="text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin className="h-4 w-4" /> {outlet.address}
                </p>
                <div className="flex gap-2 mt-4">
                    <Badge variant={outlet.priority === 'high' ? 'destructive' : 'default'}>
                        Priority: {outlet.priority}
                    </Badge>
                    <Badge variant="outline">Cat: {outlet.category}</Badge>
                </div>
            </div>

            <Card className="p-4 bg-orange-50 border-orange-200 dark:bg-orange-950/20 dark:border-orange-900">
                <div className="flex gap-3">
                    <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 shrink-0" />
                    <div className="text-sm text-orange-800 dark:text-orange-300">
                        <p className="font-semibold">Special Instruction</p>
                        <p>Check expiry dates for biscuits shelf. Competitor running promo.</p>
                    </div>
                </div>
            </Card>

            <div className="space-y-3">
                {stop?.status === 'pending' && (
                    <Button className="w-full h-12 text-lg" onClick={handleCheckIn} disabled={checkingIn}>
                        {checkingIn ? "Verifying Location..." : "📍 Check In"}
                    </Button>
                )}

                {stop?.status === 'in-progress' && (
                    <Button className="w-full h-12 text-lg" variant="secondary" onClick={() => router.push(`/mobile/visit/${outletId}`)}>
                        Continue Visit
                    </Button>
                )}

                {stop?.status === 'completed' && (
                    <Button className="w-full h-12" variant="outline" disabled>
                        ✅ Visit Completed
                    </Button>
                )}

                <Button variant="outline" className="w-full" asChild>
                    <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${outlet.location.lat},${outlet.location.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Navigation className="mr-2 h-4 w-4" /> Navigate
                    </a>
                </Button>
            </div>
        </div>
    );
}

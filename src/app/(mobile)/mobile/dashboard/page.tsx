"use client";
import { useStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock } from "lucide-react";
import Link from "next/link";

export default function MobileDashboard() {
    const currentUser = useStore(s => s.currentUser);
    const routes = useStore(s => s.routes);

    // Find active route for user
    const todayRoute = routes.find(r => r.merchandiserId === currentUser?.id);
    const pendingStops = todayRoute?.stops.filter(s => s.status === 'pending').length || 0;
    const completedStops = todayRoute?.stops.filter(s => s.status === 'completed').length || 0;

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <header>
                <h1 className="text-2xl font-bold">Hello, {currentUser?.name?.split(' ')[0]} 👋</h1>
                <p className="text-muted-foreground text-sm">Ready for today's route?</p>
            </header>

            {todayRoute ? (
                <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:border-blue-900">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-blue-600" />
                            {todayRoute.name}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between text-sm mb-4">
                            <div className="flex items-center gap-1 text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{todayRoute.date}</span>
                            </div>
                            <div className="font-semibold text-blue-700 dark:text-blue-300">
                                {pendingStops} Stops Left
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="h-2 w-full bg-blue-200 rounded-full overflow-hidden dark:bg-blue-900">
                                <div
                                    className="h-full bg-blue-600 transition-all duration-500"
                                    style={{ width: `${(completedStops / (todayRoute.stops.length || 1)) * 100}%` }}
                                />
                            </div>
                            <p className="text-xs text-right text-muted-foreground">{completedStops}/{todayRoute.stops.length} Completed</p>
                        </div>

                        <Button className="w-full mt-4" asChild>
                            <Link href="/mobile/route">view Route</Link>
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardContent className="pt-6 text-center text-muted-foreground">
                        No route assigned for today.
                    </CardContent>
                </Card>
            )}

            <div>
                <h2 className="font-semibold mb-3">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-24 flex-col gap-2" disabled>
                        <Clock className="h-6 w-6" />
                        History
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2" disabled>
                        <Calendar className="h-6 w-6" />
                        Schedule
                    </Button>
                </div>
            </div>
        </div>
    );
}

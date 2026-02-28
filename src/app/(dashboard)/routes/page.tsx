"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { Plus, Map, Calendar } from "lucide-react";

export default function RoutesPage() {
    const routes = useStore(s => s.routes);
    const users = useStore(s => s.users);

    const getMerchandiserName = (id: string) => users.find(u => u.id === id)?.name || 'Unknown';

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Routes</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Create Route
                </Button>
            </div>

            <div className="grid gap-4">
                {routes.map(route => (
                    <Card key={route.id}>
                        <CardHeader className="flex flex-row items-center justify-between py-4">
                            <div className="space-y-1">
                                <CardTitle className="text-lg">{route.name}</CardTitle>
                                <p className="text-sm text-muted-foreground flex items-center gap-2">
                                    <Calendar className="h-3 w-3" /> {route.date} • {getMerchandiserName(route.merchandiserId)}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">
                                    <Map className="mr-2 h-4 w-4" /> View Map
                                </Button>
                                <Button variant="ghost" size="sm">Edit</Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {route.stops.map((stop, index) => (
                                    <div key={stop.id} className="flex items-center gap-2 min-w-[150px] border p-2 rounded bg-zinc-50 dark:bg-zinc-900">
                                        <div className={`w-2 h-2 rounded-full ${stop.status === 'completed' ? 'bg-green-500' : stop.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'}`} />
                                        <div className="text-xs">
                                            <p className="font-semibold">Stop {index + 1}</p>
                                            <p className="text-muted-foreground capitalize">{stop.status}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { Plus, User as UserIcon, Mail, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function UsersPage() {
    const users = useStore(s => s.users);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Users</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add User
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {users.map(user => (
                    <Card key={user.id}>
                        <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                                        <UserIcon className="h-6 w-6 text-secondary-foreground" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{user.name}</h3>
                                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                                            <Mail className="h-3 w-3 mr-1" /> {user.email}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                                <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                                    <Shield className="h-3 w-3 mr-1" /> {user.role}
                                </Badge>
                                <Button variant="ghost" size="sm" className="text-xs">Manage</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

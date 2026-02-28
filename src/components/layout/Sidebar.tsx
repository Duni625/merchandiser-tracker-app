"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Map,
    Users,
    BarChart3,
    Settings,
    LogOut
} from "lucide-react";
import { useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const logout = useStore(s => s.logout);

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Routes', href: '/routes', icon: Map },
        { name: 'Users', href: '/users', icon: Users },
        { name: 'Reports', href: '/reports', icon: BarChart3 },
    ];

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="flex h-screen w-64 flex-col justify-between border-r bg-card px-3 py-4">
            <div className="space-y-4">
                <div className="px-3 py-2">
                    <h2 className="text-xl font-bold tracking-tight">MerchTrack</h2>
                    <p className="text-xs text-muted-foreground">Admin Portal</p>
                </div>
                <nav className="space-y-1">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="space-y-1">
                <Link
                    href="/settings"
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                    <Settings className="h-4 w-4" />
                    Settings
                </Link>
                <Button variant="ghost" className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-destructive" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            </div>
        </div>
    );
}

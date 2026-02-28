"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, ClipboardList, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Home", href: "/mobile/dashboard", icon: Home },
    { name: "My Route", href: "/mobile/route", icon: MapPin },
    { name: "History", href: "/mobile/history", icon: ClipboardList },
    { name: "Profile", href: "/mobile/profile", icon: User },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white dark:bg-zinc-950 px-4 pb-4 pt-2 shadow-up md:hidden">
            <div className="flex justify-around items-center">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center gap-1 p-2 text-xs font-medium transition-colors",
                                isActive ? "text-blue-600 dark:text-blue-400" : "text-zinc-500 dark:text-zinc-400"
                            )}
                        >
                            <item.icon className={cn("h-6 w-6", isActive && "fill-current")} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}

export default BottomNav;

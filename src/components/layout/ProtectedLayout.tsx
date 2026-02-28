"use client";
import React, { useEffect } from 'react';
import { useRBAC } from "@/hooks/useRBAC";
import { useRouter } from "next/navigation";
import { Role } from "@/lib/types";

interface ProtectedLayoutProps {
    children: React.ReactNode;
    allowedRoles?: Role[];
}

export default function ProtectedLayout({ children, allowedRoles }: ProtectedLayoutProps) {
    const router = useRouter();
    const { isAuthenticated, user, hasAnyRole } = useRBAC();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
            return;
        }

        if (allowedRoles && !hasAnyRole(allowedRoles)) {
            if (user?.role === "merchandiser") {
                router.push("/mobile/dashboard");
            } else {
                router.push("/dashboard");
            }
        }
    }, [isAuthenticated, user, allowedRoles, router, hasAnyRole]);

    if (!isAuthenticated) return <div className="flex h-screen items-center justify-center">Loading...</div>;
    if (allowedRoles && !hasAnyRole(allowedRoles)) return null;

    return <>{children}</>;
}

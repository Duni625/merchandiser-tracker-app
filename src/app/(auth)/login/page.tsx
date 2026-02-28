"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { useEffect, useState, Suspense } from "react";

function LoginContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const login = useStore((state) => state.login);
    const currentUser = useStore((state) => state.currentUser);

    const roleParam = searchParams.get("role");
    const [role, setRole] = useState<'admin' | 'merchandiser' | null>(
        (roleParam === 'admin' || roleParam === 'merchandiser') ? roleParam : null
    );

    useEffect(() => {
        if (currentUser) {
            if (currentUser.role === 'merchandiser') router.push('/mobile/dashboard');
            else router.push('/dashboard');
        }
    }, [currentUser, router]);

    const handleLogin = () => {
        if (!role) return;

        // Simulate login
        login(role);
        // Effect will handle redirect
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 dark:bg-zinc-900">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg dark:bg-zinc-950">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Welcome Back</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Sign in to continue to MerchTrack
                    </p>
                </div>

                <div className="space-y-4">
                    {(!roleParam) && (
                        <div className="grid grid-cols-2 gap-4">
                            <Button
                                variant={role === 'merchandiser' ? 'default' : 'outline'}
                                onClick={() => setRole('merchandiser')}
                            >
                                Merchandiser
                            </Button>
                            <Button
                                variant={role === 'admin' ? 'default' : 'outline'}
                                onClick={() => setRole('admin')}
                            >
                                Admin
                            </Button>
                        </div>
                    )}

                    <div className="p-4 bg-blue-50 text-blue-800 rounded text-sm dark:bg-blue-900/20 dark:text-blue-200">
                        <p>Selected Role: <strong>{role || 'None'}</strong></p>
                        <p className="mt-1 text-xs">Simulated authentication. No password required.</p>
                    </div>

                    <Button className="w-full" size="lg" onClick={handleLogin} disabled={!role}>
                        Sign In
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginContent />
        </Suspense>
    );
}

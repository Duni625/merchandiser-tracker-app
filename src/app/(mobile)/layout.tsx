import ProtectedLayout from "@/components/layout/ProtectedLayout";
import BottomNav from "@/components/mobile/BottomNav";

export default function MobileLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedLayout allowedRoles={['merchandiser']}>
            <div className="flex flex-col h-screen bg-gray-50 dark:bg-zinc-950 pb-16">
                <main className="flex-1 overflow-y-auto p-4">
                    {children}
                </main>
                <BottomNav />
            </div>
        </ProtectedLayout>
    );
}

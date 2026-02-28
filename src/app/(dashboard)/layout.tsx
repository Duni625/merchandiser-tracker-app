import ProtectedLayout from "@/components/layout/ProtectedLayout";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedLayout allowedRoles={['admin', 'manager']}>
            <div className="flex h-screen bg-gray-100 dark:bg-zinc-900">
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </ProtectedLayout>
    );
}

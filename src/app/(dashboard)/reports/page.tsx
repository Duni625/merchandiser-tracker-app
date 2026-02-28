"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useStore } from "@/lib/store";
// Recharts removed to avoid installation dependency. Using CSS progress bars.
// User wanted "Reporting & Analytics with data visualization". 
// I'll stick to simple CSS based charts or Shadcn implementation if available. 
// Shadcn charts usually use Recharts.
// Let's implement a simple CSS-based visualizer for now to avoid dependency hell blocks.

export default function ReportsPage() {
    const visits = useStore(s => s.visits);
    const products = useStore(s => s.products);

    // Aggregation Logic
    const salesByProduct = products.map(p => {
        const totalSold = visits.flatMap(v => v.stock || [])
            .filter(s => s.productId === p.id)
            .reduce((acc, curr) => acc + curr.soldQuantity, 0);
        return { name: p.name, value: totalSold, sku: p.sku };
    }).sort((a, b) => b.value - a.value);

    const maxSales = Math.max(...salesByProduct.map(s => s.value), 10); // Avoid div by zero

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Sales Performance by Product</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {salesByProduct.map((item, index) => (
                                <div key={item.name} className="space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">{item.name}</span>
                                        <span className="text-muted-foreground">{item.value} units</span>
                                    </div>
                                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-600 rounded-full"
                                            style={{ width: `${(item.value / maxSales) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                            {salesByProduct.length === 0 && <p className="text-muted-foreground text-sm">No sales data recorded yet.</p>}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Visit Compliance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center py-8">
                            <div className="text-5xl font-bold mb-2">{visits.length}</div>
                            <p className="text-muted-foreground">Total Visits Completed</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

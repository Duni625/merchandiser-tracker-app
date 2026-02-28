import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight mb-4">MerchTrack</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        Comprehensive solution for field merchandiser tracking and outlet management.
      </p>
      <div className="flex gap-4">
        <Button asChild>
          <Link href="/login?role=merchandiser">Merchandiser Login</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/login?role=admin">Admin Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}

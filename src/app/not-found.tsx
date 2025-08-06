import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex-col text-center space-y-4">
        <h2>Not Found</h2>
        <p>Could not find requested resource</p>
        <Link href="/dashboard">
          <Button className="cursor-pointer">Return to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}

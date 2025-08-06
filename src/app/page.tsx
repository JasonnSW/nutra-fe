"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Button type="button" onClick={() => router.push("/dashboard")}>
        Dashboard
      </Button>
    </div>
  );
}

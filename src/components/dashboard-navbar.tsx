import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  ChartBar,
  Users,
  Settings,
  Home,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Inventaris",
    href: "/dashboard/inventaris",
    icon: Package,
  },
  {
    title: "Prediksi",
    href: "/dashboard/prediksi",
    icon: ChartBar,
  },
  {
    title: "Redistribusi",
    href: "/dashboard/redistribusi",
    icon: ChartBar,
  },
  {
    title: "Pengguna",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Pengaturan",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function DashboardNavbar() {
  const pathname = usePathname();
  return (
    <nav className="grid items-start px-4 py-4">
      <Link href="/" className="flex items-center gap-2 px-2 py-4 mb-6">
        <Home className="w-6 h-6 text-[#4CAF50]" />
        <span className="text-lg font-normal text-[#4CAF50] font-poppins">
          Nutra
        </span>
      </Link>
      <div className="grid gap-1">
        {navItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
              pathname === item.href
                ? "bg-green-200/50 text-[#4caf50] font-medium"
                : "text-muted-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}

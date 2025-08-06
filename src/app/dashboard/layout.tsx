"use client";

import DashboardNavbar from "@/components/dashboard-navbar";
import UserNavbar from "@/components/user-navbar";
import Image from "next/image";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <div className="flex flex-1">
          <nav className="flex items-center space-x-4 lg:space-x-6">
            <div className="flex flex-col items-start justify-center">
              <div className="relative flex items-center justify-center">
                <h1 className="flex items-center justify-center text-4xl font-bold tracking-tight text-[#4CAF50] font-montserrat">
                  Nu
                  <span>
                    <Image
                      alt="nutra-logo"
                      src="/nutra-logo.svg"
                      width={32}
                      height={32}
                      className="translate-y-1/4"
                    />
                  </span>
                  ra
                </h1>
              </div>
              <p className="text-xs font-poppins font-bold leading-relaxed text-[#39833C] mt-0.5">
                Bahan Tersegar, Gizi Terjamin
              </p>
            </div>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <UserNavbar />
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-64 border-r bg-background md:block">
          <DashboardNavbar />
        </aside>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

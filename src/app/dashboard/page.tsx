"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ClipboardPen } from "lucide-react";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EconomicLossTables from "@/features/dashboard/components/economic-loss";
import StockStatusTables from "@/features/dashboard/components/stock-status";
import ApproachingExpirationTables from "@/features/dashboard/components/approaching-expiration";
import { WasteLossTables } from "@/features/dashboard/components/waste-loss";
import { useDashboard } from "@/features/dashboard/hooks/use-dashboard";

export default function DashboardPage() {
  const { data, isLoading } = useDashboard();
  console.log(data);
  return (
    <div className="container">
      <main className="flex items-center space-x-4 lg:space-x-6">
        <div className="flex flex-col items-start justify-center">
          <div className="relative flex items-center justify-center">
            <h1 className="flex items-center justify-center text-2xl font-bold tracking-tight text-black font-poppins">
              Dashboard
            </h1>
          </div>
          <p className="text-sm font-poppins font-normal leading-relaxed text-[#64748B] mt-0.5">
            Ringkasan stok dan status bahan segar SPPG Tanah Sareal
          </p>
        </div>
      </main>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 mt-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Stok aktif</CardTitle>
            <DollarSign className="h-4 w-4 text-[#4CAF50]" />
          </CardHeader>
          <CardContent className="text-[#020817]">
            <div className="font-bold text-2xl">{data?.totalWeight} kg</div>
            <p className="text-[#64748B]">Nilai: Rp {data?.totalPrice}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Batch aktif</CardTitle>
            <ClipboardPen className="h-4 w-4 text-[#4CAF50]" />
          </CardHeader>
          <CardContent>
            <div className="flex flex-row items-center gap-x-4">
              <div className="font-bold text-3xl">
                {data?.totalActiveBatches}
              </div>
              <div className="gap-4 flex items-stretch">
                <Badge className="bg-[#EDF7EE] text-black font-bold text-base rounded-lg">
                  {data?.greenBatches} Aman
                </Badge>
                <Badge className="bg-[#ffd588] text-black font-bold text-base rounded-lg">
                  {data?.yellowBatches} Waspada
                </Badge>
                <Badge className="bg-[#ffb5b5] text-black font-bold text-base rounded-lg">
                  {data?.redBatches} Kritis
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Stok Menipis</CardTitle>
            <DollarSign className="h-4 w-4 text-[#4CAF50]" />
          </CardHeader>
          <CardContent>
            <div className="font-bold text-2xl">
              5 <span>bahan</span>
            </div>
            <p className="text-[#64748B]">Bayam, Tomat, Telur, Ayam, Wortel</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-4">
        <Tabs defaultValue="status-stok">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100">
            <TabsTrigger value="status-stok">Status Stok</TabsTrigger>
            <TabsTrigger value="mendekati-kadaluarsa">
              Mendekati Kadaluarsa
            </TabsTrigger>
            <TabsTrigger value="waste-loss">Waste Loss</TabsTrigger>
            <TabsTrigger value="kerugian-ekonomi">Kerugian Ekonomi</TabsTrigger>
          </TabsList>
          <TabsContent value="status-stok">
            <StockStatusTables />
          </TabsContent>
          <TabsContent value="mendekati-kadaluarsa">
            <ApproachingExpirationTables />
          </TabsContent>
          <TabsContent value="waste-loss">
            <WasteLossTables />
          </TabsContent>
          <TabsContent value="kerugian-ekonomi">
            <EconomicLossTables />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

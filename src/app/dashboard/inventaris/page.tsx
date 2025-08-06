import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InventarisTable from "@/features/inventaris/components/inventaris-tables";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddBatchForm } from "@/features/inventaris/components/add-batch-form";
import { MenuUsageForm } from "@/features/inventaris/components/menu-usage";

export default function InventarisPage() {
  return (
    <div className="container">
      <main className="flex items-center space-x-4 lg:space-x-6">
        <div className="flex flex-col items-start justify-center">
          <div className="relative flex items-center justify-center">
            <h1 className="flex items-center justify-center text-2xl font-bold tracking-tight text-black font-poppins">
              Inventaris
            </h1>
          </div>
          <p className="text-sm font-poppins font-normal leading-relaxed text-[#64748B] mt-0.5">
            Ringkasan stok dan status bahan segar SPPG Tanah Sareal
          </p>
        </div>
      </main>
      <Tabs className="mt-4" defaultValue="semua-bahan">
        <TabsList className="grid w-full grid-cols-5 bg-gray-100">
          <TabsTrigger value="semua-bahan">Semua Bahan</TabsTrigger>
          <TabsTrigger value="sayuran">Sayuran</TabsTrigger>
          <TabsTrigger value="buah">Buah</TabsTrigger>
          <TabsTrigger value="protein">Protein</TabsTrigger>
          <TabsTrigger value="bahan-pokok">Bahan Pokok</TabsTrigger>
        </TabsList>
        <TabsContent value="semua-bahan">
          <InventarisTable category="semua-bahan" />
        </TabsContent>
        <TabsContent value="sayuran">
          <InventarisTable category="sayuran" />
        </TabsContent>
        <TabsContent value="buah">
          <InventarisTable category="buah" />
        </TabsContent>
        <TabsContent value="protein">
          <InventarisTable category="protein" />
        </TabsContent>
        <TabsContent value="bahan-pokok">
          <InventarisTable category="bahan-pokok" />
        </TabsContent>
      </Tabs>
      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="font-bold text-black font-poppins text-xl">
            Tambah Batch Baru
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AddBatchForm />
        </CardContent>
      </Card>
      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="font-bold text-black font-poppins text-xl">
            Penggunaan Bahan Berdasarkan Menu
          </CardTitle>
        </CardHeader>
        <CardContent>
          <MenuUsageForm />
        </CardContent>
      </Card>
    </div>
  );
}

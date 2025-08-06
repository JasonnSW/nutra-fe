"use client";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useGetAllActiveBatches } from "../hooks/use-inventaris";

interface InventoryTableProps {
  category?: "semua-bahan" | "sayuran" | "buah" | "protein" | "bahan-pokok";
}

// const data = [
//   {
//     id: 1,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Kritis",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 2,
//     kode: "TOMAT-20250520-K1-B",
//     bahan: "Tomat",
//     berat: "12.3 kg",
//     tanggal_masuk: "20 Mei 2025",
//     tanggal_expired: "23 Mei 2025",
//     status: "Kritis",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 3,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Kritis",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 4,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Aman",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 6,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Waspada",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 7,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Waspada",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 8,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Waspada",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
//   {
//     id: 9,
//     kode: "BAYAM-20250521-K1-A",
//     bahan: "Bayam",
//     berat: "8.5 kg",
//     tanggal_masuk: "21 Mei 2025",
//     tanggal_expired: "22 Mei 2025",
//     status: "Waspada",
//     lokasi: "Gudang 1",
//     harga: 359000,
//   },
// ];

export default function InventarisTable({
  category = "semua-bahan",
}: InventoryTableProps) {
  const { data } = useGetAllActiveBatches();
  const [searchTerm, setSearchTerm] = useState("");
  const items = Array.isArray(data) ? data : [];

  const filteredData = items
    .filter((item: any) => {
      const matchesCategory =
        category === "semua-bahan" ||
        (category === "sayuran" && item.category === "sayuran") ||
        (category === "buah" && item.category === "buah") ||
        (category === "protein" && item.category === "protein") ||
        (category === "bahan-pokok" && item.category === "bahan-pokok");

      const matchesSearch =
        item.batchCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.ingredientName.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort(
      (a: any, b: any) =>
        new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime()
    );

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Cari batch atau bahan..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline">Filter</Button>
      </div>
      <div className="max-h-[340px] overflow-y-auto border rounded-md my-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Kode Batch</TableHead>
              <TableHead>Bahan</TableHead>
              <TableHead>Berat</TableHead>
              <TableHead>Tanggal Masuk</TableHead>
              <TableHead>Tanggal Expired</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Lokasi</TableHead>
              <TableHead>Harga</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((item) => (
              <TableRow
                key={item.id}
                className={
                  item.freshnessStatus === "RED"
                    ? "bg-[#FFDBDB]"
                    : item.status === "YELLOW"
                    ? "bg-yellow-50"
                    : "bg-green-50"
                }
              >
                <TableCell className="font-medium">{item.batchCode}</TableCell>
                <TableCell>{item.ingredientName}</TableCell>
                <TableCell>{item.weight}</TableCell>
                <TableCell>{item.entryDate}</TableCell>
                <TableCell>{item.expiryDate}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      item.freshnessStatus === "RED"
                        ? "border-red-500 text-red-500"
                        : item.status === "YELLOW"
                        ? "border-yellow-500 text-yellow-500"
                        : "border-green-500 text-green-500"
                    }
                  >
                    {item.freshnessStatus}
                  </Badge>
                </TableCell>
                <TableCell>{item.storageLocation}</TableCell>
                <TableCell>{item.price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

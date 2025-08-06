import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";

const data = [
  {
    id: 1,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Kritis",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 2,
    kode: "TOMAT-20250520-K1-B",
    bahan: "Tomat",
    berat: "12.3 kg",
    tanggal_masuk: "20 Mei 2025",
    tanggal_expired: "23 Mei 2025",
    status: "Kritis",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 3,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Kritis",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 4,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Aman",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 6,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Waspada",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 7,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Waspada",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 8,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Waspada",
    lokasi: "Gudang 1",
    harga: 359000,
  },
  {
    id: 9,
    kode: "BAYAM-20250521-K1-A",
    bahan: "Bayam",
    berat: "8.5 kg",
    tanggal_masuk: "21 Mei 2025",
    tanggal_expired: "22 Mei 2025",
    status: "Waspada",
    lokasi: "Gudang 1",
    harga: 359000,
  },
];

export default function ApproachingExpirationTables() {
  return (
    <div>
      <Card className="mt-4">
        <div className="font-bold text-2xl my-1 ml-4">
          Bahan Mendekati Kadaluarsa
        </div>
        <CardContent className="overflow-y-auto h-[350px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Kode Batch</TableHead>
                <TableHead>Bahan</TableHead>
                <TableHead>Berat</TableHead>
                <TableHead>Tanggal Masuk</TableHead>
                <TableHead>Tanggal Expired</TableHead>
                <TableHead>Tanggal Status</TableHead>
                <TableHead className="w-[50px] text-end">Harga beli</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow
                  key={item.id}
                  className={
                    item.status === "Kritis"
                      ? "bg-red-50"
                      : item.status === "Waspada"
                      ? "bg-yellow-50"
                      : "bg-green-50"
                  }
                >
                  <TableCell className="font-medium">{item.kode}</TableCell>
                  <TableCell>{item.bahan}</TableCell>
                  <TableCell>{item.berat}</TableCell>
                  <TableCell>{item.tanggal_masuk}</TableCell>
                  <TableCell>{item.tanggal_expired}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        item.status === "Kritis"
                          ? "border-red-500 text-red-500"
                          : item.status === "Waspada"
                          ? "border-yellow-500 text-yellow-500"
                          : "border-green-500 text-green-500"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-end">{item.harga}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

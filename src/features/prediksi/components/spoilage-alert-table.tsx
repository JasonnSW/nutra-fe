"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const alertData = {
  critical: [
    {
      id: 1,
      kodeBatch: "BAYAM-20250521-K1-A",
      bahan: "Bayam",
      kategori: "Sayuran",
      tglMasuk: "21 Mei 2025",
      tglExpired: "22 Mei 2025",
      prediksiSpoilage: "22 Mei 2025 (Hari Ini)",
      konfidensiBusuk: 95,
      faktorUtama: "Suhu Penyimpanan",
      status: "Kritis",
      harga: "",
    },
    {
      id: 2,
      kodeBatch: "TOMAT-20250520-K1-B",
      bahan: "Tomat",
      kategori: "Sayuran",
      tglMasuk: "20 Mei 2025",
      tglExpired: "23 Mei 2025",
      prediksiSpoilage: "22 Mei 2025 (Hari Ini)",
      konfidensiBusuk: 87,
      faktorUtama: "Kondisi Awal",
      status: "Kritis",
      harga: "",
    },
    {
      id: 3,
      kodeBatch: "KANGKUNG-20250521-K2-A",
      bahan: "Kangkung",
      kategori: "Sayuran",
      tglMasuk: "21 Mei 2025",
      tglExpired: "22 Mei 2025",
      prediksiSpoilage: "22 Mei 2025 (Hari Ini)",
      konfidensiBusuk: 92,
      faktorUtama: "Usia Bahan",
      status: "Kritis",
      harga: "",
    },
  ],
  warning: [
    {
      id: 4,
      kodeBatch: "AYAM-20250521-F1-A",
      bahan: "Ayam",
      kategori: "Protein",
      tglMasuk: "21 Mei 2025",
      tglExpired: "24 Mei 2025",
      prediksiSpoilage: "23 Mei 2025 (Besok)",
      konfidensiBusuk: 65,
      faktorUtama: "Suhu Penyimpanan",
      status: "Waspada",
      harga: "",
    },
    {
      id: 5,
      kodeBatch: "WORTEL-20250522-K1-A",
      bahan: "Wortel",
      kategori: "Sayuran",
      tglMasuk: "22 Mei 2025",
      tglExpired: "25 Mei 2025",
      prediksiSpoilage: "24 Mei 2025 (2 Hari)",
      konfidensiBusuk: 45,
      faktorUtama: "Kelembapan",
      status: "Waspada",
      harga: "5",
    },
    {
      id: 6,
      kodeBatch: "TELUR-20250520-K2-A",
      bahan: "Telur",
      kategori: "Protein",
      tglMasuk: "20 Mei 2025",
      tglExpired: "25 Mei 2025",
      prediksiSpoilage: "24 Mei 2025 (2 Hari)",
      konfidensiBusuk: 40,
      faktorUtama: "Usia Bahan",
      status: "Waspada",
      harga: "5",
    },
  ],
  all: [],
};

interface SpoilageAlertTableProps {
  status: "critical" | "warning" | "all";
}

export function SpoilageAlertTable({ status }: SpoilageAlertTableProps) {
  const data = alertData[status];

  const handleAction = (action: string, batch: string) => {};

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Kode Batch</TableHead>
          <TableHead>Bahan</TableHead>
          <TableHead>Prediksi Pembusukan</TableHead>
          <TableHead>Konfidensi</TableHead>
          <TableHead>Faktor Utama</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Harga Beli</TableHead>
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
            <TableCell className="font-medium">{item.kodeBatch}</TableCell>
            <TableCell>{item.bahan}</TableCell>
            <TableCell>{item.prediksiSpoilage}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Progress
                  value={item.konfidensiBusuk}
                  className={`h-2 ${
                    item.konfidensiBusuk > 80
                      ? "bg-red-100"
                      : item.konfidensiBusuk > 40
                      ? "bg-yellow-100"
                      : "bg-green-100"
                  }`}
                />
                <span className="text-xs">{item.konfidensiBusuk}%</span>
              </div>
            </TableCell>
            <TableCell>{item.faktorUtama}</TableCell>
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
            <TableCell className="text-right">{item.harga}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

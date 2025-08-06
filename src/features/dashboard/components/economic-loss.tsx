"use client";

import React from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
  {
    name: "Ayam",
    count: 50000,
    fill: "var(--chart-1)",
  },
  {
    name: "Tomat",
    count: 27000,
    fill: "var(--chart-2)",
  },
  {
    name: "Bayam",
    count: 18000,
    fill: "var(--chart-3)",
  },
  {
    name: "Telur",
    count: 90000,
    fill: "var(--chart-4)",
  },
  {
    name: "Wortel",
    count: 9000,
    fill: "var(--chart-5)",
  },
];

const FoodLossData = [
  {
    content: "Optimasi Penyimpanan Sayuran",
    subContent:
      "Pindahkan sayuran hijau ke Kulkas 1 yang memiliki suhu lebih rendah untuk memperpanjangmasa simpan.",
  },
  {
    content: "Prioritaskan Penggunaan Tomat",
    subContent:
      "Gunakan batch tomat TOMAT-20250520-K1-B dalam menu besok untuk menghindari pembusukan.",
  },
  {
    content: "Evaluasi Jumlah Pembelian Ayam",
    subContent:
      "Kurangi pembelian ayam sebesar 15% untuk menghindari kelebihan stok berdasarkan pola konsumsi.",
  },
  {
    content: "Pelatihan Staf FIFO",
    subContent:
      "Lakukan pelatihan ulang tentang prinsip FIFO untuk memastikan batch lama digunakan terlebih dahulu.",
  },
];

export default function EconomicLossTables() {
  console.log(FoodLossData);
  return (
    <div className="container">
      <div className="space-y-4">
        <KerugianEkonomiBahanCard data={data} />
        <div className="flex gap-x-4 ">
          <RingkasanKerugianEkonomi />
          <RekomendasiPenguranganFoodLoss data={FoodLossData} />
        </div>
      </div>
    </div>
  );
}

export const KerugianEkonomiBahanCard = ({ data }: { data: any }) => {
  return (
    <>
      <Card>
        <div className="font-bold text-2xl my-1 ml-4">
          Nilai Kerugian Ekonomi per Bahan
        </div>
        <CardContent className="max-h-dvh">
          <div>
            <ChartContainer
              config={{
                count: {
                  label: "Jumlah Batch",
                  color: "hsl(var(--chart-1))",
                },
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="count"
                    fill="var(--color-chart-1)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export const RingkasanKerugianEkonomi = () => {
  return (
    <div className="container">
      <Card className="px-4 min-h-[400px]">
        <div className="text-xl text-[#020817] font-semibold font-inter">
          Ringkasan Kerugian Ekonomi
        </div>
        <div className="gap-y-4">
          <div className="my-2">
            <h1 className="text-[#64748B] text-sm font-medium">
              Total Kerugian Bulan Ini
            </h1>
            <p className="text-[#EF4444] text-2xl font-bold leading-relaxed">
              Rp 1,250,000
            </p>
          </div>
          <div>
            <h1 className="text-[#64748B] text-sm font-medium">
              Perbandingan Kerugian dengan Bulan Lalu
            </h1>
            <p className="text-[#EF4444] text-2xl font-bold leading-relaxed">
              +15% (Rp 187,500)
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export const RekomendasiPenguranganFoodLoss = ({ data }: { data: any }) => {
  return (
    <div className="container">
      <Card className="px-4 min-h-[400px]">
        <CardTitle>
          <div className="text-xl text-[#020817] font-semibold font-inter">
            Rekomendasi Pengurangan Food Loss
          </div>
        </CardTitle>
        <div className="gap-y-4">
          <div className="my-2 w-full">
            {/* {data.map((item: any, index: number) => {
              <div key={index}>
                <div className="text-[#020817] text-sm font-medium">
                  {item.content}
                </div>
                <div className="text-[#64748B] text-2xl font-bold leading-relaxed">
                  {item.subContent}
                </div>
              </div>;
            })} */}
            <CardContent>
              <div className="mb-2">
                <div className="text-[#020817] text-sm font-medium">
                  Optimasi Penyimpanan Sayuran
                </div>
                <div className="text-[#64748B] text-sm font-normal leading-relaxed">
                  Pindahkan sayuran hijau ke Kulkas 1 yang memiliki suhu lebih
                  rendah untuk memperpanjangmasa simpan.
                </div>
              </div>
              <div className="mb-2">
                <div className="text-[#020817] text-sm font-medium">
                  Prioritaskan Penggunaan Tomat
                </div>
                <div className="text-[#64748B] text-sm font-normal leading-relaxed">
                  Gunakan batch tomat TOMAT-20250520-K1-B dalam menu besok untuk
                  menghindari pembusukan.
                </div>
              </div>
              <div className="mb-2">
                <div className="text-[#020817] text-sm font-medium">
                  Evaluasi Jumlah Pembelian Ayam
                </div>
                <div className="text-[#64748B] text-sm font-normal leading-relaxed">
                  Kurangi pembelian ayam sebesar 15% untuk menghindari kelebihan
                  stok berdasarkan pola konsumsi.
                </div>
              </div>
              <div className="mb-2">
                <div className="text-[#020817] text-sm font-medium">
                  Pelatihan Staf FIFO
                </div>
                <div className="text-[#64748B] text-sm font-normal leading-relaxed">
                  Lakukan pelatihan ulang tentang prinsip FIFO untuk memastikan
                  batch lama digunakan terlebih dahulu.
                </div>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
};

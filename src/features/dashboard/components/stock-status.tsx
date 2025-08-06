"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
  {
    name: "Sayur",
    count: 28,
    fill: "var(--chart-1)",
  },
  {
    name: "Buah",
    count: 24,
    fill: "var(--chart-2)",
  },
  {
    name: "Protein",
    count: 20,
    fill: "var(--chart-3)",
  },
  {
    name: "Bahan Pokok",
    count: 16,
    fill: "var(--chart-4)",
  },
];

const statusData = [
  {
    status: "Aman",
    count: 28,
    fill: "var(--chart-1)",
  },
  {
    status: "Waspada",
    count: 20,
    fill: "var(--chart-3)",
  },
  {
    status: "Kritis",
    count: 22,
    fill: "var(--chart-5)",
  },
];

export default function StockStatusTables() {
  return (
    <div className="container">
      <div className="space-y-4">
        <DistribusiBahanCard />
        <StatusKesegaranCard />
      </div>
    </div>
  );
}

export const DistribusiBahanCard = () => {
  return (
    <>
      <Card>
        <div className="font-bold text-2xl my-1 ml-4">
          Distribusi Kategori Bahan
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

export const StatusKesegaranCard = () => {
  return (
    <>
      <Card>
        <div className="font-bold text-2xl my-1 ml-4">
          Status Kesegaran Batch
        </div>
        <CardContent>
          <div className="max-h-dvh">
            <ChartContainer
              className="min-h-[100px]"
              config={{
                count: {
                  label: "Jumlah Batch",
                  color: "#4CAF50",
                },
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData} layout="vertical">
                  <XAxis type="number" />
                  <YAxis dataKey="status" type="category" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="count"
                    fill="var(--color-count)"
                    radius={[0, 4, 4, 0]}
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

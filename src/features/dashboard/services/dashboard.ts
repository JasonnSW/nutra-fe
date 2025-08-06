"use server";

import { apiClient } from "@/lib/api-client";

export async function getDashboardSummary() {
  const res = apiClient("/api/dashboard/summary", "GET");
  return res;
}

export async function getDashboardAlerts() {
  const res = apiClient("/api/dashboard/alerts", "GET");
  return res;
}

"use server";

import { apiClient } from "@/lib/api-client";

export async function getAllActiveBatches() {
  const res = apiClient("/api/batches", "GET");
  return res;
}

export async function getExpiringBatches() {
  const res = apiClient("/api/batches/expiring", "GET");
  return res;
}

export async function createBatch(payload: any): Promise<any> {
  const res = await apiClient("/api/batches", "POST", {
    body: JSON.stringify(payload),
  });
  return res;
}

export async function useBatch(payload: any): Promise<any> {
  const res = await apiClient("/api/batches/use", "POST", {
    body: JSON.stringify(payload),
  });
  return res;
}

export async function getBatchesStats() {
  const res = await apiClient("/api/batches/stats", "GET");
  return res;
}

export async function createMenu(payload: any): Promise<any> {
  const res = await apiClient("/api/menus", "POST", {
    body: JSON.stringify(payload),
  });
  return res;
}

export async function getAllMenu() {
  const res = apiClient("/api/menus", "GET");
  return res;
}

export async function getCategories() {
  const res = apiClient("/api/menus/categories", "GET");
  return res;
}

export async function createProductionMenu(payload: any): Promise<any> {
  const res = await apiClient("/api/production/produce", "POST", {
    body: JSON.stringify(payload),
  });
  return res;
}

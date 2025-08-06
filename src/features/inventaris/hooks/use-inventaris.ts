"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createBatch,
  createMenu,
  createProductionMenu,
  getAllActiveBatches,
  getAllMenu,
  getBatchesStats,
  getCategories,
  getExpiringBatches,
  useBatch,
} from "../services/inventaris";

export const useCreateBatch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: any) => createBatch(payload),
    onSuccess: () => {
      toast.success("Create Batch Successfull");
      queryClient.invalidateQueries({ queryKey: ["batches"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["inventaris"] });
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
    onError: (error: Error) => {
      toast.error("Create Batch Error", {
        description: error.message,
      });
    },
  });
};

export const useBatchMenu = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: any) => useBatch(payload),
    onSuccess: () => {
      toast.success("Use Batch Successfull");
      queryClient.invalidateQueries({ queryKey: ["batches"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["inventaris"] });
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
    onError: (error: Error) => {
      toast.error("Use Batch Error", {
        description: error.message,
      });
    },
  });
};

export const useCreateMenu = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: any) => createMenu(payload),
    onSuccess: () => {
      toast.success("Use Menu Successfull");
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      queryClient.invalidateQueries({ queryKey: ["batches"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["inventaris"] });
    },
    onError: (error: Error) => {
      toast.error("Use Menu Error", {
        description: error.message,
      });
    },
  });
};

export const useGetAllActiveBatches = () => {
  const res = useQuery<any, any, any>({
    queryKey: ["batches"],
    queryFn: getAllActiveBatches,
  });
  return res;
};

export const useGetExpiringBatches = () => {
  const res = useQuery<any, any, any>({
    queryKey: ["batches"],
    queryFn: getExpiringBatches,
  });
  return res;
};

export const useGetBatchesStats = () => {
  const res = useQuery<any, any, any>({
    queryKey: ["menu"],
    queryFn: getBatchesStats,
  });
  return res;
};

export const useGetAllMenu = () => {
  const res = useQuery<any, any, any>({
    queryKey: ["menu"],
    queryFn: getAllMenu,
  });
  return res;
};

export const useGetCategories = () => {
  const res = useQuery<any, any, any>({
    queryKey: ["menu"],
    queryFn: getCategories,
  });
  return res;
};

export const useCreateProductionMenu = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: any) => createProductionMenu(payload),
    onSuccess: () => {
      toast.success("Use Menu Successfull");
      queryClient.invalidateQueries({ queryKey: ["batches"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["inventaris"] });
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
    onError: (error: Error) => {
      toast.error("Use Menu Error", {
        description: error.message,
      });
    },
  });
};

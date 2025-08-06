import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary } from "../services/dashboard";

export const useDashboard = () => {
  const res = useQuery<any, any, any>({
    queryKey: ["dashboard"],
    queryFn: getDashboardSummary,
  });
  return res;
};

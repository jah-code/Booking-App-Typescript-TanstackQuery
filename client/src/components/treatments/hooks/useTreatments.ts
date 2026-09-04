import { axiosInstance } from "@/axiosInstance";
import { queryKeys } from "@/react-query/constants";
import type { ITreatment } from "@shared/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";

async function getTreatments(): Promise<ITreatment[]> {
  const { data } = await axiosInstance.get("/treatments");
  return data;
}

export function useTreatments(): ITreatment[] {
  const fallback: ITreatment[] = [];

  const { data = fallback } = useQuery({
    queryKey: [queryKeys.treatments],
    queryFn: getTreatments,
  });

  return data;
}

export function usePrefetchTreatments(): void {
  const queryClient = useQueryClient();
  queryClient.prefetchQuery({
    queryKey: [queryKeys.treatments],
    queryFn: getTreatments,
  });
}

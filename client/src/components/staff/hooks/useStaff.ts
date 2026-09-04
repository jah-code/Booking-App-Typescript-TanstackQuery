import { axiosInstance } from "@/axiosInstance";
import { queryKeys } from "@/react-query/constants";
import type { IStaff } from "@shared/types";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function getStaff(): Promise<IStaff[]> {
  const { data } = await axiosInstance.get("/staff");
  return data;
}

export function useStaff() {
  const [filter, setFilter] = useState("all");
  const fallback: IStaff[] = [];

  const { data: staff = fallback } = useQuery({
    queryKey: [queryKeys.staff],
    queryFn: getStaff,
  });

  return { staff, filter, setFilter };
}

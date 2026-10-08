import { axiosInstance } from "@/axiosInstance";
import { queryKeys } from "@/react-query/constants";
import type { IStaff } from "@shared/types";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { filterByTreatment } from "../utils";

async function getStaff(): Promise<IStaff[]> {
  const { data } = await axiosInstance.get("/staff");
  return data;
}

export function useStaff() {
  const [filter, setFilter] = useState("all");
  const fallback: IStaff[] = [];

  const selectFn = useCallback(
    (unfilteredStaff: IStaff[]) => {
      if (filter === "all") return unfilteredStaff;
      return filterByTreatment(unfilteredStaff, filter);
    },
    [filter],
  );

  const { data: staff = fallback } = useQuery({
    queryKey: [queryKeys.staff],
    queryFn: getStaff,
    select: selectFn,
  });

  return { staff, filter, setFilter };
}

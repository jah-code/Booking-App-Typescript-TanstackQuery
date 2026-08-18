import type { IStaff } from "@shared/types";

export function filterByTreatment(
  staff: IStaff[],
  treatmentName: string,
): IStaff[] {
  return staff.filter((person) =>
    person.treatmentNames
      .map((t) => t.toLowerCase())
      .includes(treatmentName.toLowerCase()),
  );
}

import dayjs from "dayjs";

import type { IAppointment, AppointmentDateMap } from "@shared/types";

export function appointmentInPast(appointmentData: IAppointment): boolean {
  const now = dayjs();
  return dayjs(appointmentData.dateTime) < now;
}

export function getAppointmentColor(
  appointmentData: IAppointment,
  userId: number | undefined,
): [string, string] {
  const taken = !!appointmentData.userId;

  if (taken || appointmentInPast(appointmentData)) {
    const textColor = "black";
    const bgColor = appointmentData.userId === userId ? "white" : "gray.300";
    return [textColor, bgColor];
  }
  const textColor = "white";

  switch (appointmentData.treatmentName.toLowerCase()) {
    case "hair":
      return [textColor, "purple.700"];
    case "eyebrows":
      return [textColor, "blue.700"];
    case "manicure":
      return [textColor, "green.700"];
    default:
      return [textColor, "black"];
  }
}

export function getAvailableAppointments(
  appointments: AppointmentDateMap,
  userId: number | null,
): AppointmentDateMap {
  // clone so as not to mutate argument directly
  const filteredAppointments = { ...appointments };

  // only keep appointments that are open (or taken by the logged-in user) and are not in the past)
  Object.keys(filteredAppointments).forEach((date) => {
    const dateNum = Number(date);
    filteredAppointments[dateNum] = filteredAppointments[dateNum].filter(
      (appointment: IAppointment) =>
        (!appointment.userId || appointment.userId === userId) &&
        !appointmentInPast(appointment),
    );
  });

  return filteredAppointments;
}

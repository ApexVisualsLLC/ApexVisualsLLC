"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db/client";
import { bookings } from "@/lib/db/schema";
import { generateBookingToken } from "@/lib/booking/token";
import { FORMATS, projectSummary, projectTypeLabel } from "@/lib/booking/project-types";
import { intakeSchema } from "@/lib/booking/validation";
import { sendNewRequestEmail } from "@/lib/email/send-new-request-email";
import { sendRequestReceivedEmail } from "@/lib/email/send-request-received-email";

export type IntakeFormState = {
  error?: string;
};

export async function createBooking(
  _prevState: IntakeFormState,
  formData: FormData
): Promise<IntakeFormState> {
  const projectType = projectTypeLabel(formData.get("projectType"));
  if (!projectType) return { error: "Pick what you want filmed." };

  const format = FORMATS.find((item) => item === formData.get("format"));

  const parsed = intakeSchema.safeParse({
    package: formData.get("package"),
    clientName: formData.get("clientName"),
    clientEmail: formData.get("clientEmail"),
    clientPhone: formData.get("clientPhone"),
    where: formData.get("where"),
    when: formData.get("when"),
    projectDetails: formData.get("projectDetails"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check your info and try again." };
  }

  const bookingToken = generateBookingToken();

  const [booking] = await db.insert(bookings).values({
    bookingToken,
    status: "pending",
    package: parsed.data.package,
    clientName: parsed.data.clientName,
    clientEmail: parsed.data.clientEmail,
    clientPhone: parsed.data.clientPhone,
    projectDetails: projectSummary({
      type: projectType,
      format,
      where: parsed.data.where,
      when: parsed.data.when,
      details: parsed.data.projectDetails,
    }),
  }).returning();

  /* Sent now rather than after they pick a time, so nobody who stops here is missed. The request is
     already saved, so a problem with the email must not show the visitor an error. */
  try {
    if (booking) await Promise.all([sendNewRequestEmail(booking), sendRequestReceivedEmail(booking)]);
  } catch (err) {
    console.error("New request email error:", err instanceof Error ? err.message : err);
  }

  redirect(`/book/${bookingToken}`);
}

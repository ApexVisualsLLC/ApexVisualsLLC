import "server-only";
import { getResendClient } from "./resend-client";
import { RUSSELL_EMAIL } from "./addresses";
import { db } from "@/lib/db/client";
import { bookingEmailLog, type Booking } from "@/lib/db/schema";

const SITE_URL = "https://apexvisualsutah.com";

/**
 * Anyone can type any address into the form, so nothing the visitor wrote is repeated here except
 * a plain first name. Otherwise the form could be used to send strangers someone else's message.
 */
function greeting(clientName: string): string {
  const first = clientName.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? `Hi ${first},` : "Hi,";
}

/**
 * Confirms to the client that their project came through, with the link to their booking page.
 * Never throws: the project is already saved, so a failed send is logged for the admin page.
 */
export async function sendRequestReceivedEmail(booking: Booking): Promise<void> {
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  if (!fromEmail) {
    await logEmailResult(booking.id, "failed", "RESEND_FROM_EMAIL is not set.");
    return;
  }

  try {
    const resend = getResendClient();
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: booking.clientEmail,
      replyTo: RUSSELL_EMAIL,
      subject: "We got your project",
      text: [
        greeting(booking.clientName),
        "",
        "Thanks for telling us about your project. It came through, and we'll reply within 24 hours with your quote. Nothing is charged until you've seen it.",
        "",
        "This is your booking page. Save the link, because your time, your quote and your finished files will all be there:",
        `${SITE_URL}/book/${booking.bookingToken}`,
        "",
        "Have a question or something to add? Just reply to this email.",
        "",
        "— Apex Visuals LLC",
      ].join("\n"),
    });

    if (error) {
      await logEmailResult(booking.id, "failed", error.message ?? "Unknown Resend error");
      return;
    }

    await logEmailResult(booking.id, "sent", null);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error sending email";
    await logEmailResult(booking.id, "failed", message);
  }
}

async function logEmailResult(
  bookingId: number,
  status: "sent" | "failed",
  errorMessage: string | null
): Promise<void> {
  await db.insert(bookingEmailLog).values({
    bookingId,
    emailType: "request_received",
    status,
    errorMessage,
  });
}

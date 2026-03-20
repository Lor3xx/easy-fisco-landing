"use client";
import emailjs from "@emailjs/browser";

export async function send(to_name: string, from_name: string, email: string, phoneNumber: string, coupon: string, hasPartitaIVA: string): Promise<boolean> {
    try {
    const res = await emailjs.send(
      "service_96tybso",
      "template_s5o6zvx",
      {
        from_name,
        to_name,
        phoneNumber,
        email,
        coupon,
        hasPartitaIVA
      },
      "jlnMP96qP8RD7M1ty"
    );

    return true;
  } catch (error) {
    console.error("EmailJS error:", error);
    throw new Error("Failed to send email");
  }
}
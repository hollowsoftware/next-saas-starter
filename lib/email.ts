import { Resend } from "resend";
import { brand } from "@/config/brand";

const resend = new Resend(process.env.RESEND_API_KEY);
const from = `${brand.name} <noreply@${process.env.EMAIL_DOMAIN ?? "example.com"}>`;

export async function sendWelcomeEmail(to: string, name: string) {
  return resend.emails.send({
    from,
    to,
    subject: `Welcome to ${brand.name}`,
    html: `<h1>Welcome, ${name}!</h1><p>You're all set. <a href="${brand.url}">Start building</a>.</p>`,
  });
}

export async function sendPasswordResetEmail(to: string, token: string) {
  const url = `${brand.url}/reset-password?token=${token}`;
  return resend.emails.send({
    from,
    to,
    subject: "Reset your password",
    html: `<p>Click <a href="${url}">here</a> to reset your password. Expires in 1 hour.</p>`,
  });
}

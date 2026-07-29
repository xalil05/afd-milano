import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailTemplate {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(template: EmailTemplate): Promise<void> {
  await resend.emails.send({
    from: "AFD MILANO <contact@afd-milano.com>",
    to: template.to,
    subject: template.subject,
    html: template.html,
  });
}

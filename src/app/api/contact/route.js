import { Resend } from "resend";

import { site } from "@/src/config/site";

/*
 * Contact form endpoint. Needs RESEND_API_KEY, CONTACT_EMAIL and
 * CONTACT_FROM in .env.local (see .env.example).
 *
 * Note: API routes don't work with `output: "export"` (Firebase /
 * static hosting). Delete this folder on static-export projects.
 */
export async function POST(request) {
  try {
    const { name, email, organisation, message, company } = await request.json();

    // Honeypot — bots fill in the hidden "company" field.
    if (company) {
      return Response.json({ success: true });
    }

    if (!name || !email || !message) {
      return Response.json(
        { error: "Please complete all fields." },
        { status: 400 },
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: `${site.name} Website <${process.env.CONTACT_FROM}>`,
      to: [process.env.CONTACT_EMAIL],
      replyTo: email,
      subject: `New website enquiry from ${name}`,
      text: `
NEW WEBSITE ENQUIRY

Name:
${name}

Email:
${email}

Organisation:
${organisation || "—"}

Message:
${message}
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        { error: "Unable to send enquiry." },
        { status: 500 },
      );
    }

    return Response.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Contact form error:", error);

    return Response.json({ error: "Unable to send enquiry." }, { status: 500 });
  }
}

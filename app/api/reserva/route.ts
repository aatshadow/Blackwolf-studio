import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  lang?: string;
};

const TO = process.env.RESERVA_TO_EMAIL || "alex.ceo@blackwolfsec.io";
const FROM = process.env.RESERVA_FROM_EMAIL || "Black Wolf Studio <onboarding@resend.dev>";

export async function POST(req: Request) {
  let data: Payload;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!data.name || !data.email) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 422 });
  }

  const rows = [
    ["Nombre", data.name],
    ["Email", data.email],
    ["Empresa", data.company],
    ["Teléfono", data.phone],
    ["Tipo de proyecto", data.projectType],
    ["Presupuesto", data.budget],
    ["Plazo", data.timeline],
    ["Mensaje", data.message],
    ["Idioma", data.lang],
  ].filter(([, v]) => v);

  const html = `
    <div style="font-family:system-ui,sans-serif;background:#06070a;color:#eef1f6;padding:32px;border-radius:16px">
      <h2 style="color:#e0c181;margin:0 0 4px">Nueva reserva · Black Wolf Studio</h2>
      <p style="color:#aab1c0;margin:0 0 20px">Una empresa quiere agendar una llamada.</p>
      <table style="width:100%;border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px;color:#c9a96a;font-size:13px;vertical-align:top;width:140px">${k}</td><td style="padding:8px 12px;border-bottom:1px solid #ffffff14">${String(v).replace(/</g, "&lt;")}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;

  const apiKey = process.env.RESEND_API_KEY;

  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FROM,
          to: [TO],
          reply_to: data.email,
          subject: `🐺 Reserva — ${data.name}${data.company ? ` · ${data.company}` : ""}`,
          html,
        }),
      });
      if (!res.ok) {
        const txt = await res.text();
        console.error("[reserva] resend error", res.status, txt);
        return NextResponse.json({ ok: false, error: "email_failed" }, { status: 502 });
      }
    } catch (e) {
      console.error("[reserva] resend exception", e);
      return NextResponse.json({ ok: false, error: "email_exception" }, { status: 502 });
    }
  } else {
    // No email provider configured yet — log so nothing is lost in dev.
    console.log("[reserva] (no RESEND_API_KEY) submission:", JSON.stringify(data, null, 2));
  }

  return NextResponse.json({ ok: true });
}

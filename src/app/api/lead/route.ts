/**
 * Lead capture. Forwards each lead as JSON to SHEET_WEBHOOK_URL, the Google Apps Script web app that appends a
 * row to the client's Google Sheet (script and setup: docs/google-sheet-webhook.gs). Two sources:
 *  - calculator_popup: { whatsapp, spendBand }. Calculator inputs are never sent (the privacy policy says they
 *    stay in the browser).
 *  - fit_quiz: { email, zone, score, answers }.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.company === "string" && body.company.trim() !== "") return Response.json({ ok: true, stored: false });

  const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const source = body.source === "fit_quiz" ? "fit_quiz" : "calculator_popup";
  const page = str(body.page, 120);

  let lead: Record<string, unknown>;
  if (source === "fit_quiz") {
    const email = str(body.email, 160);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 422 });
    }
    const zone = ["fit", "close", "notYet"].includes(body.zone as string) ? body.zone : "";
    const score = typeof body.score === "number" ? Math.max(0, Math.min(100, Math.round(body.score))) : null;
    const answers = Array.isArray(body.answers) ? body.answers.slice(0, 4).map((a) => str(a, 160)) : [];
    lead = { source, email, zone, score, answers, page };
  } else {
    const whatsapp = str(body.whatsapp, 40);
    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      return Response.json({ ok: false, error: "Enter a valid WhatsApp number" }, { status: 422 });
    }
    lead = { source, whatsapp, spendBand: str(body.spendBand, 60), page };
  }

  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) {
    // Not wired up yet: don't block the visitor.
    return Response.json({ ok: true, stored: false });
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, at: new Date().toISOString() }),
    });
    // Apps Script answers 200 with an HTML page when it fails, so only its own { ok: true } counts as stored.
    const reply = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    const stored = res.ok && reply?.ok === true;
    if (!stored) console.error(`Lead not saved to the sheet (${source}): webhook answered ${res.status} without ok: true`);
    return Response.json({ ok: true, stored });
  } catch (e) {
    console.error(`Lead not saved to the sheet (${source}): ${e instanceof Error ? e.message : "request failed"}`);
    return Response.json({ ok: true, stored: false });
  }
}

/**
 * Appends NorthGauge website leads to a Google Sheet. The site sends them to SHEET_WEBHOOK_URL.
 *
 * Setup (from the Google account that owns the Sheet):
 *  1. Open the Sheet > Extensions > Apps Script. Paste this file in and save.
 *  2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *  3. Copy the web app URL (ends in /exec) into SHEET_WEBHOOK_URL in the site's environment, then redeploy the site.
 * After editing this script, use Deploy > Manage deployments > Edit > New version, so the URL stays the same.
 */
const TAB = "Leads";
const HEADERS = ["Received", "Source", "WhatsApp", "Email", "Monthly ad spend", "Quiz result", "Score", "Quiz answers", "Page"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const lead = JSON.parse(e.postData.contents);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      new Date(lead.at),
      text(lead.source),
      text(lead.whatsapp),
      text(lead.email),
      text(lead.spendBand),
      text(lead.zone),
      typeof lead.score === "number" ? lead.score : "",
      text((lead.answers || []).join("\n")),
      text(lead.page),
    ]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** The leading apostrophe keeps "+91 …" as text and stops anything typed on the site running as a formula. */
function text(v) {
  return v ? "'" + v : "";
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

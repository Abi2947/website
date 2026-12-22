/**
 * Portfolio contact form backend (Google Apps Script web app).
 *
 * For every submission it:
 *   1. saves it to the "Submissions" sheet (no limit),
 *   2. emails it to OWNER_EMAIL (Reply goes to the visitor),
 *   3. sends the visitor a "Thank you for reaching out" auto-reply.
 *
 * Gmail quota for a free account is ~100 emails/day, and each submission uses
 * 2 (notification + auto-reply). Past that, submissions are still saved to the
 * sheet, just without emails.
 *
 * Setup (one time):
 *   1. Create a Google Sheet (any name) while signed in as OWNER_EMAIL.
 *   2. In the sheet: Extensions → Apps Script. Replace Code.gs with this file. Save.
 *   3. Deploy → New deployment → type "Web app".
 *        Execute as: Me    Who has access: Anyone
 *      Authorize when asked (Advanced → Go to project → Allow).
 *   4. Copy the Web app URL (ends in /exec) into CONTACT_ENDPOINT in
 *      src/components/Contact.tsx.
 *
 * After editing this script: Deploy → Manage deployments → Edit → Version: New
 * version → Deploy. The URL stays the same.
 */

const OWNER_EMAIL = "utsabgautam47@gmail.com";
const OWNER_NAME = "Utsab Gautam";
const SHEET_NAME = "Submissions";
const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Honeypot: real visitors never see this field, bots fill it in.
    if (p.company) return json({ success: true });

    const name = clean(p.name, 100);
    const email = clean(p.email, 254);
    const subject = clean(p.subject, 150);
    const message = clean(p.message, 5000);

    if (!name || !EMAIL_RE.test(email) || !subject || message.length < 10) {
      return json({ success: false, message: "Invalid form data" });
    }

    getSheet().appendRow([new Date(), name, email, subject, message]);

    const quota = MailApp.getRemainingDailyQuota();

    if (quota >= 1) {
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        replyTo: email,
        name: "Portfolio contact form",
        subject: "Portfolio contact: " + subject,
        htmlBody:
          '<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">' +
          row("Name", name) +
          row("Email", email) +
          row("Subject", subject) +
          row("Message", message) +
          "</table>",
      });
    }

    if (quota >= 2) {
      MailApp.sendEmail({
        to: email,
        replyTo: OWNER_EMAIL,
        name: OWNER_NAME,
        subject: "Thank you for reaching out",
        htmlBody:
          '<div style="font-family:sans-serif;line-height:1.5">' +
          "<p>Hi " + escapeHtml(name) + ",</p>" +
          "<p>Thank you for reaching out! I've received your message and " +
          "will get back to you as soon as possible.</p>" +
          "<p>Best regards,<br>" + OWNER_NAME + "<br>" +
          '<a href="https://www.utsabgautam.com.np">utsabgautam.com.np</a></p>' +
          '<hr style="border:none;border-top:1px solid #ddd">' +
          '<p style="color:#666;font-size:13px">Your message:<br><b>' +
          escapeHtml(subject) + "</b><br>" +
          escapeHtml(message).replace(/\n/g, "<br>") + "</p>" +
          "</div>",
      });
    }

    return json({ success: true });
  } catch (err) {
    console.error(err);
    return json({ success: false, message: "Server error" });
  }
}

// Opening the /exec URL in a browser should show "ok".
function doGet() {
  return ContentService.createTextOutput("ok");
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Received", "Name", "Email", "Subject", "Message"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function clean(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function row(label, value) {
  return (
    '<tr><td style="border:1px solid #ddd;font-weight:bold;vertical-align:top">' +
    label +
    '</td><td style="border:1px solid #ddd">' +
    escapeHtml(value).replace(/\n/g, "<br>") +
    "</td></tr>"
  );
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

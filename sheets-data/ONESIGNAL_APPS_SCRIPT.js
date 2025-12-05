/**
 * ====================================================
 * ONESIGNAL AUTO-NOTIFICATION FROM GOOGLE SHEETS
 * ====================================================
 *
 * HOW TO SET UP:
 *
 * 1. Open your Google Sheet
 * 2. Go to Extensions → Apps Script
 * 3. Delete any existing code
 * 4. Paste this entire code
 * 5. Click Save (Ctrl+S)
 * 6. Click Run → Run function → Select "setupTrigger" → Run
 * 7. Grant permissions when asked
 * 8. Done!
 *
 * HOW TO SEND NOTIFICATION:
 * - Add a row to News sheet
 * - In "sendNotification" column (Column E), type: TRUE
 * - Notification sends automatically!
 * - Column changes to "SENT" after sending
 *
 * ====================================================
 */

const ONESIGNAL_APP_ID = "407ea911-b0ba-48fd-b027-9e8f44cdba50";
const ONESIGNAL_REST_API_KEY =
  "os_v2_app_ib7ksenqxjep3mbht2hujtn2kb7a2pqlpngegr5aggrvit725epawfydd4uoojoolxgi3t45u2u2xfoucheky2tr5whobtqtwvl6i7q";

/**
 * Runs automatically when sheet is edited
 */
function onEdit(e) {
  try {
    const sheet = e.source.getActiveSheet();
    const sheetName = sheet.getName();

    // Only trigger for News sheet
    if (sheetName !== "News") return;

    const row = e.range.getRow();

    // Skip header row
    if (row === 1) return;

    // Column E = sendNotification
    const sendNotifCol = 5;
    const shouldSend = sheet.getRange(row, sendNotifCol).getValue();

    if (shouldSend === true || shouldSend === "TRUE" || shouldSend === "true") {
      // Get news content from Column D
      const newsContent = sheet.getRange(row, 4).getValue();

      if (newsContent) {
        sendPushNotification("📢 కొత్త వార్త!", newsContent.toString());
        // Mark as sent
        sheet.getRange(row, sendNotifCol).setValue("SENT");
      }
    }
  } catch (error) {
    console.error("onEdit error:", error);
  }
}

/**
 * Sends push notification via OneSignal
 */
function sendPushNotification(title, message) {
  const url = "https://onesignal.com/api/v1/notifications";

  const payload = {
    app_id: ONESIGNAL_APP_ID,
    included_segments: ["All"],
    headings: { en: title, te: title },
    contents: { en: message, te: message },
  };

  const options = {
    method: "POST",
    contentType: "application/json",
    headers: {
      Authorization: "Basic " + ONESIGNAL_REST_API_KEY,
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const result = JSON.parse(response.getContentText());
    console.log("Notification sent:", result);
    return result;
  } catch (error) {
    console.error("Failed to send:", error);
    throw error;
  }
}

/**
 * Run this ONCE to set up the trigger
 */
function setupTrigger() {
  // Remove existing triggers
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach((trigger) => ScriptApp.deleteTrigger(trigger));

  // Create new trigger
  ScriptApp.newTrigger("onEdit")
    .forSpreadsheet(SpreadsheetApp.getActive())
    .onEdit()
    .create();

  console.log("✅ Trigger set up! Edit News sheet to send notifications.");
}

/**
 * Test notification - run this to verify it works
 */
function testNotification() {
  sendPushNotification("🧪 టెస్ట్", "OneSignal పని చేస్తుంది!");
}

/**
 * ====================================================
 * NEWS SHEET STRUCTURE:
 *
 * Column A: id
 * Column B: date
 * Column C: time
 * Column D: content (notification message)
 * Column E: sendNotification (TRUE → SENT)
 * ====================================================
 */

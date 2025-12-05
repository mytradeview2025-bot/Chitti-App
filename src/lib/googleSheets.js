// Google Sheets Configuration
// Replace this with your actual Google Sheet ID
// The Sheet ID is the long string in the URL: https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
export const GOOGLE_SHEET_ID = "1lkX71t6nB-3QiqLEOXyvVk0XmwNj4jgKXffIRaX31w0";

// Sheet names (tabs in your Google Sheet) - these should match exactly
export const SHEET_NAMES = {
  MEMBERS: "Members",
  CHITTI_DETAILS: "ChittiDetails",
  LOAN_DETAILS: "LoanDetails",
  MONTH_VIEW: "MonthView",
  BOARD_MEMBERS: "BoardMembers",
  AGREEMENTS: "Agreements",
  ABSTRACT: "Abstract",
  NEWS: "News",
  EVENTS: "Events",
};

/**
 * Fetches data from a specific sheet tab
 * Uses the Google Sheets API v4 with public access (no API key needed for published sheets)
 * @param {string} sheetName - The name of the sheet tab
 * @returns {Promise<Array>} - Array of objects with headers as keys
 */
export async function fetchSheetData(sheetName) {
  try {
    // Google Sheets public CSV export URL
    const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(
      sheetName
    )}`;

    const response = await fetch(url, {
      next: { revalidate: 60 }, // Cache for 60 seconds, then revalidate
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: ${sheetName}`);
    }

    const text = await response.text();

    // Google returns JSONP-like response, we need to extract the JSON
    // Response format: google.visualization.Query.setResponse({...})
    const jsonString = text.match(
      /google\.visualization\.Query\.setResponse\(([\s\S]*)\);?/
    );

    if (!jsonString || !jsonString[1]) {
      throw new Error("Invalid response format from Google Sheets");
    }

    const data = JSON.parse(jsonString[1]);

    // Extract headers from first row
    const headers = data.table.cols.map((col) => col.label || col.id);

    // Convert rows to array of objects
    const rows = data.table.rows.map((row) => {
      const obj = {};
      row.c.forEach((cell, index) => {
        const header = headers[index];
        // Handle null cells - prefer formatted value (f) for display, fallback to value (v)
        // This ensures dates like "12/6/2025" show as typed, not as Date(2025,11,6)
        if (cell) {
          obj[header] =
            cell.f !== undefined && cell.f !== null
              ? cell.f
              : cell.v !== null
              ? cell.v
              : "";
        } else {
          obj[header] = "";
        }
      });
      return obj;
    });

    return rows;
  } catch (error) {
    console.error(`Error fetching sheet ${sheetName}:`, error);
    throw error;
  }
}

/**
 * Fetches all sheets data at once
 * @returns {Promise<Object>} - Object with sheet names as keys
 */
export async function fetchAllSheetsData() {
  const results = {};

  const promises = Object.entries(SHEET_NAMES).map(async ([key, sheetName]) => {
    try {
      results[key] = await fetchSheetData(sheetName);
    } catch (error) {
      console.error(`Failed to fetch ${sheetName}:`, error);
      results[key] = [];
    }
  });

  await Promise.all(promises);
  return results;
}

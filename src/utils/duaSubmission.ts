export interface DuaSubmissionPayload {
  guestName: string;
  wish: string;
  submittedAt: string;
}

// Configure via Cloudflare / Vite environment variable: VITE_DUA_SHEET_WEBHOOK_URL
// Points to a private Google Apps Script Web App connected to your Google Sheet.
const DUA_SHEET_WEBHOOK_URL = (import.meta.env.VITE_DUA_SHEET_WEBHOOK_URL || '').trim();

export function isDuaSheetConfigured(): boolean {
  return DUA_SHEET_WEBHOOK_URL.length > 0;
}

export async function submitDuaToPrivateSheet(payload: DuaSubmissionPayload): Promise<void> {
  if (!DUA_SHEET_WEBHOOK_URL) {
    return;
  }

  try {
    // Use no-cors + text/plain so Google Apps Script Web Apps accept the request cleanly
    // from any mobile browser without CORS preflight errors.
    await fetch(DUA_SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // Never interrupt the guest's lantern animation if a mobile network is offline
  }
}

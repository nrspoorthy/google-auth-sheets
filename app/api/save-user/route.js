import { google } from "googleapis"

export async function POST(req) {
  try {
    const body = await req.json()

    console.log(
      "PRIVATE KEY EXISTS:",
      !!process.env.GOOGLE_PRIVATE_KEY
    )

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    })

    const sheets = google.sheets({
      version: "v4",
      auth: await auth.getClient(),
    })

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Sheet1!A:C",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            body.name,
            body.email,
            new Date().toLocaleString(),
          ],
        ],
      },
    })

    return Response.json({ success: true })
  } catch (error) {
    console.error("SHEETS ERROR:", error)
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}

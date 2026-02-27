import { NextRequest, NextResponse } from "next/server";

/**
 * Simulates network latency. Use this in your endpoint so the candidate
 * is forced to handle loading states on the frontend.
 * @param ms - Delay in milliseconds (e.g. 500)
 */
export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MOCK_CONTACTS = [
  { id: "1", name: "Alice Johnson", email: "alice.johnson@company.com", role: "Engineer" },
  { id: "2", name: "Bob Smith", email: "bob.smith@company.com", role: "Designer" },
  { id: "3", name: "Carol Williams", email: "carol.williams@company.com", role: "Product Manager" },
  { id: "4", name: "David Brown", email: "david.brown@company.com", role: "Engineer" },
  { id: "5", name: "Eve Davis", email: "eve.davis@company.com", role: "Marketing" },
  { id: "6", name: "Frank Miller", email: "frank.miller@company.com", role: "Engineer" },
  { id: "7", name: "Grace Wilson", email: "grace.wilson@company.com", role: "Designer" },
  { id: "8", name: "Henry Moore", email: "henry.moore@company.com", role: "Support" },
  { id: "9", name: "Ivy Taylor", email: "ivy.taylor@company.com", role: "Engineer" },
  { id: "10", name: "Jack Anderson", email: "jack.anderson@company.com", role: "Sales" },
  { id: "11", name: "Kate Thomas", email: "kate.thomas@company.com", role: "Product Manager" },
  { id: "12", name: "Leo Jackson", email: "leo.jackson@company.com", role: "Engineer" },
  { id: "13", name: "Mia White", email: "mia.white@company.com", role: "Designer" },
  { id: "14", name: "Noah Harris", email: "noah.harris@company.com", role: "Marketing" },
  { id: "15", name: "Olivia Martin", email: "olivia.martin@company.com", role: "Support" },
  { id: "16", name: "Paul Garcia", email: "paul.garcia@company.com", role: "Engineer" },
  { id: "17", name: "Quinn Martinez", email: "quinn.martinez@company.com", role: "Sales" },
  { id: "18", name: "Rachel Robinson", email: "rachel.robinson@company.com", role: "Product Manager" },
  { id: "19", name: "Sam Clark", email: "sam.clark@company.com", role: "Engineer" },
  { id: "20", name: "Tina Lewis", email: "tina.lewis@company.com", role: "Designer" },
  { id: "21", name: "Uma Lee", email: "uma.lee@company.com", role: "Marketing" },
  { id: "22", name: "Victor Walker", email: "victor.walker@company.com", role: "Support" },
  { id: "23", name: "Wendy Hall", email: "wendy.hall@company.com", role: "Engineer" },
  { id: "24", name: "Xavier Young", email: "xavier.young@company.com", role: "Sales" },
  { id: "25", name: "Yara King", email: "yara.king@company.com", role: "Product Manager" },
  { id: "26", name: "Zach Wright", email: "zach.wright@company.com", role: "Engineer" },
  { id: "27", name: "Amy Scott", email: "amy.scott@company.com", role: "Designer" },
  { id: "28", name: "Ben Green", email: "ben.green@company.com", role: "Marketing" },
  { id: "29", name: "Clara Adams", email: "clara.adams@company.com", role: "Support" },
  { id: "30", name: "Dan Baker", email: "dan.baker@company.com", role: "Engineer" },
];

const RESULTS_LIMIT = 10;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q")?.trim() ?? "";

  // Candidate: Filter MOCK_CONTACTS by name or email (case-insensitive).
  // Return the filtered list limited to RESULTS_LIMIT (top 5 or 10).
  // Use the delay() helper to simulate latency so the frontend must handle loading.

  await delay(500);

  // TODO: Filter and return results (candidate implements this)
  return NextResponse.json([]);
}

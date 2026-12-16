import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";
import { isValidIndianMobile } from "@/lib/validation";

/** Sends a one-time code. In this demo no SMS goes out — the code is always 123456. */
export async function POST(request: Request) {
  const body = await readJson<{ phone: string }>(request);
  if (!isValidIndianMobile(str(body?.phone))) return badRequest("Please enter a valid 10-digit mobile number.");
  await simulateNetwork();
  return Response.json({ sent: true, resendInSeconds: 30 });
}

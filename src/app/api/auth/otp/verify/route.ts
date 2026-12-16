import { DEMO } from "@/lib/server/mock-db";
import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";

export async function POST(request: Request) {
  const body = await readJson<{ phone: string; code: string }>(request);
  const code = str(body?.code);
  if (!/^\d{6}$/.test(code)) return badRequest("Enter the 6-digit code.");
  await simulateNetwork();
  if (code !== DEMO.otp) return badRequest("That code didn't match. Try again.", 401);
  return Response.json({ ok: true, next: "/onboarding/profile" });
}

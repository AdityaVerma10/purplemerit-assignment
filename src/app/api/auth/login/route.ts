import { findUser } from "@/lib/server/mock-db";
import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";

export async function POST(request: Request) {
  const body = await readJson<{ email: string; password: string }>(request);
  const email = str(body?.email);
  const password = str(body?.password);
  if (!email || !password) return badRequest("Email and password are required.");
  await simulateNetwork();
  const user = await findUser(email);
  if (!user || user.password !== password) return badRequest("Incorrect password. Try again or reset it.", 401);
  return Response.json({ ok: true, next: "/bookings" });
}

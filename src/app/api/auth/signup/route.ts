import { createUser, findUser } from "@/lib/server/mock-db";
import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";
import { isStrongPassword, isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await readJson<{ email: string; password: string }>(request);
  const email = str(body?.email);
  const password = str(body?.password);
  if (!isValidEmail(email)) return badRequest("Please enter a valid email address.");
  if (!isStrongPassword(password))
    return badRequest("Password must be 8+ characters and include a letter, a number, and a symbol.");
  await simulateNetwork();
  if (await findUser(email)) return badRequest("An account with this email already exists.", 409);
  await createUser(email, password);
  return Response.json({ ok: true, next: "/onboarding/profile" }, { status: 201 });
}

import { findUser } from "@/lib/server/mock-db";
import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";
import { isValidEmail } from "@/lib/validation";

/** Step 1 of email sign-in: does an account already exist for this email? */
export async function POST(request: Request) {
  const body = await readJson<{ email: string }>(request);
  const email = str(body?.email).trim();
  if (!isValidEmail(email)) return badRequest("Please enter a valid email address.");
  await simulateNetwork();
  return Response.json({ exists: Boolean(await findUser(email)) });
}

import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";
import { isValidEmail } from "@/lib/validation";

/** Always answers "sent" so the endpoint can't be used to discover which emails have accounts. */
export async function POST(request: Request) {
  const body = await readJson<{ email: string }>(request);
  if (!isValidEmail(str(body?.email))) return badRequest("Please enter a valid email address.");
  await simulateNetwork();
  return Response.json({ sent: true });
}

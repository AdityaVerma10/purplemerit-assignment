import { claimUsername, isUsernameTaken, suggestUsernames } from "@/lib/server/mock-db";
import { badRequest, readJson, simulateNetwork, str } from "@/lib/server/http";
import { USERNAME_RE, normaliseUsername } from "@/lib/validation";

export async function POST(request: Request) {
  const body = await readJson<{ firstName: string; lastName: string; username: string; hasPhoto: boolean }>(request);
  const firstName = str(body?.firstName).trim();
  const lastName = str(body?.lastName).trim();
  const username = normaliseUsername(str(body?.username));
  if (!body?.hasPhoto) return badRequest("A profile photo is required");
  if (!firstName || !lastName) return badRequest("Please add your first and last name.");
  if (!USERNAME_RE.test(username)) return badRequest("Use 3–30 letters, numbers, dots or underscores.");
  await simulateNetwork();
  if (await isUsernameTaken(username)) {
    return Response.json(
      { error: "This username is already taken.", suggestions: await suggestUsernames(username, firstName, lastName) },
      { status: 409 },
    );
  }
  await claimUsername(username);
  return Response.json({ ok: true, url: `creators.app/${username}`, next: "/onboarding/website" });
}

import { isUsernameTaken, suggestUsernames } from "@/lib/server/mock-db";
import { badRequest } from "@/lib/server/http";
import { USERNAME_RE, normaliseUsername } from "@/lib/validation";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const username = normaliseUsername(url.searchParams.get("u") ?? "");
  if (!USERNAME_RE.test(username)) return badRequest("Use 3–30 letters, numbers, dots or underscores.");
  const taken = await isUsernameTaken(username);
  const suggestions = taken
    ? await suggestUsernames(username, url.searchParams.get("first") ?? username, url.searchParams.get("last") ?? "")
    : [];
  return Response.json({ available: !taken, suggestions });
}

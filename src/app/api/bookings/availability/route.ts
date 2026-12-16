import { getAvailability, saveAvailability, type Availability } from "@/lib/server/mock-db";
import { badRequest, readJson, simulateNetwork } from "@/lib/server/http";

export async function GET() {
  return Response.json({ availability: await getAvailability() });
}

export async function PUT(request: Request) {
  const body = await readJson<Availability>(request);
  if (!body?.weekly || typeof body.weekly !== "object") return badRequest("Weekly hours are required.");
  await simulateNetwork(900);
  const saved = await saveAvailability(body as Availability);
  return Response.json({ availability: saved });
}

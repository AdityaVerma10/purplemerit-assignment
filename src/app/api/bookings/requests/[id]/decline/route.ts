import { declineRequest, undoDecline } from "@/lib/server/mock-db";
import { readJson, simulateNetwork, str } from "@/lib/server/http";

/** Decline a fan's call request. The payment is refunded automatically. */
export async function POST(request: Request, ctx: RouteContext<"/api/bookings/requests/[id]/decline">) {
  const { id } = await ctx.params;
  const body = await readJson<{ reason: string; message: string; sendLink: boolean }>(request);
  await simulateNetwork();
  await declineRequest(id);
  return Response.json({ ok: true, id, reason: str(body?.reason), refunded: true });
}

/** Undo from the toast. */
export async function DELETE(_request: Request, ctx: RouteContext<"/api/bookings/requests/[id]/decline">) {
  const { id } = await ctx.params;
  await undoDecline(id);
  return Response.json({ ok: true, id });
}

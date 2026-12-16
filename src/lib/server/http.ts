import "server-only";

/** Parses a JSON body, returning `null` instead of throwing on bad input. */
export async function readJson<T extends Record<string, unknown>>(request: Request): Promise<Partial<T> | null> {
  try {
    const body = await request.json();
    return body && typeof body === "object" ? (body as Partial<T>) : null;
  } catch {
    return null;
  }
}

export function badRequest(error: string, status = 400) {
  return Response.json({ error }, { status });
}

/** Small artificial latency so loading states are visible in the demo. */
export function simulateNetwork(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const str = (v: unknown) => (typeof v === "string" ? v : "");

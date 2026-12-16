/**
 * Placeholder for the Google / Apple OAuth redirect. A real build would hand off
 * to the provider here; the demo treats it as a successful sign-up.
 */
export async function GET(request: Request, ctx: RouteContext<"/api/auth/oauth/[provider]">) {
  const { provider } = await ctx.params;
  if (provider !== "google" && provider !== "apple") return new Response("Unknown provider", { status: 404 });
  return Response.redirect(new URL("/onboarding/profile", request.url), 302);
}

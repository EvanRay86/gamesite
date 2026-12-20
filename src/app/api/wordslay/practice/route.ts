import { createSupabaseServer } from "@/lib/supabase-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const headers = { "Cache-Control": "private, no-store" };

async function practice(request: Request) {
  const rl = checkRateLimit(`ws-practice:${getClientIp(request)}`, {
    limit: 40,
    windowSeconds: 60,
  });
  if (!rl.allowed) return new Response(null, { status: 429, headers });
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Response(null, { status: 401, headers });
  // The portal's generic paywall is disabled. Check the actual subscription
  // for this feature, without changing access to any other game.
  const { data, error } = await supabase
    .from("user_subscriptions")
    .select("status")
    .eq("user_id", user.id)
    .eq("status", "active")
    .gt("current_period_end", new Date().toISOString())
    .limit(1);
  if (error || !data?.length)
    return new Response(null, { status: 403, headers });
  if (request.method === "GET")
    return new Response(null, { status: 204, headers });
  return Response.json(
    { seed: crypto.getRandomValues(new Uint32Array(1))[0] },
    { headers },
  );
}

export const GET = practice;
export const POST = practice;

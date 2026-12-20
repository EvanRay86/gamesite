import { createSupabaseServer } from "@/lib/supabase-server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { replay, score } from "../../../../../public/wordslay/daily/rules.mjs";

const headers = { "Cache-Control": "private, no-store" };
function reply(status: number, value: Record<string, number> = {}) {
  return Response.json(value, { status, headers });
}

// Only store the replay-verified score. Do not store the player's words or IP.
export async function POST(request: Request) {
  if (
    !checkRateLimit(`ws-scores:${getClientIp(request)}`, {
      limit: 20,
      windowSeconds: 60,
    }).allowed
  )
    return reply(429);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return reply(415);
  if (Number(request.headers.get("content-length")) > 20000) return reply(413);
  const admin = getSupabaseAdmin();
  if (!admin) return reply(503);
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const table = "wordslay_daily_scores";
  if (!user) {
    // Only offer sign-in if the ranking table is available on this deployment.
    const { error } = await admin
      .from(table)
      .select("day", { head: true })
      .limit(1);
    return reply(error ? 503 : 401);
  }
  const day = Math.floor(Date.now() / 86400000);
  let total: number;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return reply(413);
    const body = JSON.parse(raw);
    if (body.day !== day) return reply(409);
    const run = replay(day, body.moves);
    if (!run?.end) return reply(400);
    total = score(run).total;
  } catch {
    return reply(400);
  }

  const { error } = await admin
    .from(table)
    .upsert(
      { day, player: user.id, score: total },
      { onConflict: "day,player", ignoreDuplicates: true },
    );
  if (error) return reply(503);
  const mine = await admin
    .from(table)
    .select("score")
    .eq("day", day)
    .eq("player", user.id)
    .single();
  if (mine.error || !mine.data) return reply(503);
  const [board, ahead] = await Promise.all([
    admin
      .from(table)
      .select("score", { count: "exact" })
      .eq("day", day)
      .order("score", { ascending: false })
      .limit(1),
    admin
      .from(table)
      .select("*", { count: "exact", head: true })
      .eq("day", day)
      .gt("score", mine.data.score),
  ]);
  if (
    board.error ||
    ahead.error ||
    !board.data?.length ||
    board.count == null ||
    ahead.count == null
  )
    return reply(503);
  return reply(200, {
    players: board.count,
    rank: ahead.count + 1,
    best: board.data[0].score,
    mine: mine.data.score,
  });
}

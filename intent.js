export function intentNode(ctx) {
  const scores = ctx.scores;

  if (!scores || scores.length === 0) {
    ctx.intent = "unknown";
    return ctx;
  }

  const top = scores[0];
  const second = scores[1];

  // weak score
  if (!top || top.score < 1) {
    ctx.intent = "unknown";
    return ctx;
  }

  // 🔥 NEW: ambiguity check
  if (second && (top.score - second.score < 1)) {
    ctx.intent = "unknown";
    return ctx;
  }

  const text = ctx.input.clean;

if (text.includes("time") || text.includes("how long")) {
  ctx.intent = "timeEstimate";
  return ctx;
}

  ctx.intent = top.intent;
  return ctx;
}
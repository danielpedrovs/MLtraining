export function handlerNode(ctx, memory, handlers) {

  const lastTopic = memory.getContext("lastTopic");

  let finalIntent = ctx.intent;

  // ✅ FOLLOW-UP (SAFE)
  if (ctx.dimensions && lastTopic) {
    finalIntent = lastTopic;
  }

  // ✅ SHORT MESSAGE FOLLOW-UP
  if (ctx.input.tokens.length <= 2 && lastTopic) {
    finalIntent = lastTopic;
  }

  // ✅ SENTIMENT
  if (ctx.sentiment && lastTopic) {
    const intentKey = `${lastTopic}_${ctx.sentiment}`;
    if (handlers[intentKey]) {
      finalIntent = intentKey;
    }
  }

  // 🔒 HARD GUARD (CRITICAL FIX)
  if (typeof finalIntent !== "string") {
    console.error("❌ HANDLER CORRUPTION:", finalIntent);
    finalIntent = "unknown";
  }

  // ✅ assign ONLY here
  ctx.intent = finalIntent;

  const fn = handlers[ctx.intent] || handlers.unknown;

  ctx.response = fn(ctx, memory);

  return ctx;
}
export function handlerNode(ctx, memory, handlers) {

  const lastTopic = memory.getContext("lastTopic");

  let finalIntent = ctx.intent;

  // ✅ FOLLOW-UP (SAFE)
  if (ctx.dimensions && lastTopic) {
    finalIntent = lastTopic;
  }

 const topScore = ctx.scores?.[0]?.score || 0;
const isWeak = topScore < 2;

// Only fallback if:
// - weak intent
// - AND input looks like continuation (numbers, short, no keywords)

const isShort = ctx.input.tokens.length <= 2;
const hasNumbers = ctx.input.tokens.some(t => !isNaN(t));

if ((isWeak && isShort) || hasNumbers) {
  if (lastTopic) {
    finalIntent = lastTopic;
  }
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

  const lastIntent = memory.getContext("lastIntent");

// 🔹 If input has dimensions → force relevant intent
if (ctx.hasDimensions && lastIntent) {
  if (["paintQuantity", "costEstimate", "timeEstimate"].includes(lastIntent)) {
    ctx.intent = lastIntent;
  }
}

  // ✅ assign ONLY here
  ctx.intent = finalIntent;

  const fn = handlers[ctx.intent] || handlers.unknown;

ctx.response = fn(ctx, memory);

// 🔹 add soft variation
if (ctx.intent === "greeting" && memory.getContext("turnCount") > 1) {
  ctx.response = "How can I help you further?";
}

  return ctx;
}
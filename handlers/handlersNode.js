import { buildResponse } from "../brain/language/responsebuilder.js";

// 🧠 Resolve final intent (core brain)
function resolveIntent(ctx, memory, handlers) {

  const lastTopic = memory.getContext("lastTopic");
  const lastIntent = memory.getContext("lastIntent");

  let finalIntent = ctx.intent;

  const topScore = ctx.scores?.[0]?.score || 0;
  const isWeak = topScore < 2;

  const tokens = ctx.input.tokens || [];
  const isShort = tokens.length <= 2;
  const hasNumbers = tokens.some(t => !isNaN(t));

  // ✅ PRIORITY 1: Explicit semantic override
  if (tokens.includes("time") || tokens.includes("long")) {
    return "timeEstimate";
  }

  // ✅ PRIORITY 2: Follow-up with dimensions
  if (ctx.dimensions && lastTopic) {
    return lastTopic;
  }

  // ✅ PRIORITY 3: Weak input fallback (e.g. "3 by 4")
  if ((isWeak && isShort) || hasNumbers) {
    if (lastTopic) return lastTopic;
  }

  // ✅ PRIORITY 4: Sentiment-based variation
  if (ctx.sentiment && lastTopic) {
    const intentKey = `${lastTopic}_${ctx.sentiment}`;
    if (handlers[intentKey]) {
      return intentKey;
    }
  }

  // ✅ PRIORITY 5: Dimension reuse (strong fix)
  if (ctx.hasDimensions && lastIntent) {
    if (["paintQuantity", "costEstimate", "timeEstimate"].includes(lastIntent)) {
      return lastIntent;
    }
  }

  // 🔒 FINAL GUARD
  if (typeof finalIntent !== "string") {
    console.error("❌ HANDLER CORRUPTION:", finalIntent);
    return "unknown";
  }

  return finalIntent;
}

// 🎯 MAIN HANDLER NODE
export function handlerNode(ctx, memory, handlers) {

  // 1. Resolve intent
  const intent = resolveIntent(ctx, memory, handlers);
  ctx.intent = intent;

  // 2. Execute handler
  const fn = handlers[intent] || handlers.unknown;

  const result = fn(ctx, memory);

  // 3. Normalize response (VERY IMPORTANT)
  if (typeof result === "string") {
    ctx.response = result;
  } else if (result?.response) {
    ctx.response = result.response;
    ctx.missing = result.missing;
  } else {
    ctx.response = "Sorry, something went wrong.";
  }

  // 4. Greeting variation
  if (intent === "greeting" && memory.getContext("turnCount") > 1) {
    ctx.response = "How can I help you further?";
  }

  if (ctx.input.original === "__idle_help__") {
  ctx.intent = "idleHelp";
  return {
    response: "Would you like help with anything else?"
  };
}

  return ctx;
}
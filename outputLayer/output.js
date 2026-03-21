export function outputLayer(ctx) {
  let response = ctx.response;

  const userName = ctx.context?.userName;

  // 🔹 personalise
  if (userName && response) {
    response = `${userName}, ${response}`;
  }

  // 🔹 smart hints
  if (ctx.intent === "paintQuantity" && !ctx.hasDimensions) {
    response += " You can say something like '3 by 4'.";
  }

  if (ctx.intent === "unknown") {
    response += " Try asking about paint, cost, time or colour.";
  }

  return response;
}
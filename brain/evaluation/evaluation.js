export function evaluationNode(ctx) {
   console.log("🧪 EVALUATION RUNNING");

  // default assumption
  ctx.correct = true;

  // ❌ unknown intent → wrong
  if (!ctx.intent || ctx.intent === "unknown") {
    ctx.correct = false;
  }

  // ❌ weak confidence (low score)
  if (ctx.scores && ctx.scores[0]?.score < 2) {
    ctx.correct = false;
  }

  console.log("EVALUATION RESULT:", ctx.correct);
  
  return ctx;
}
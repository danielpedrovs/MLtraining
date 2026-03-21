import { evaluationNode } from "../evaluation/evaluation.js";
import { sendFeedback } from "./sendfeedback.js";

export function feedbackHook(ctx, memory) {

  // 🔹 DEFAULT INTENT SAFETY
  if (!ctx.intent) {
    ctx.intent = "unknown";
  }

  // 🔹 FEEDBACK SCORE (basic reinforcement signal)
  ctx.feedback = ctx.intent === "unknown" ? -1 : 1;

  // 🔹 MEMORY UPDATE (only if valid intent)
  if (ctx.intent !== "unknown") {
    memory.setContext("lastIntent", ctx.intent);
    memory.setContext("lastTopic", ctx.intent);
  }

  // 🔹 TURN COUNT
  let turnCount = memory.getContext("turnCount") || 0;
  memory.setContext("turnCount", turnCount + 1);

  // 🔹 EVALUATION (was the answer good?)
  ctx = evaluationNode(ctx);

  // 🔹 SEND FEEDBACK (learning signal storage)
  sendFeedback({
    input: ctx.input?.original,
    intent: ctx.intent,
    correct: ctx.correct,
    feedback: ctx.feedback
  });

  // 🔹 PERSONALISATION
  const userName = memory.getContext("userName");
  if (userName && ctx.response) {
    ctx.response = `${userName}, ${ctx.response}`;
  }

  return ctx;
}
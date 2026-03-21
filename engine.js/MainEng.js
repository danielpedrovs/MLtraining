import { inputLayer } from "../inputLayer/capture.js";
import { processingLayer } from "../processingLayer/process.js";
import { thinkingLayer } from "../brain/thinking.js";
import { intentNode } from "../intent.js";
import { handlerNode } from "../handlers/handlersNode.js";
import { outputLayer } from "../outputLayer/output.js";
import { feedbackHook } from "../brain/feedback/feedbackhook.js";

export function runApp(rawInput, memory, handlers) {

  // 🔹 INPUT (also handles name extraction + early interruptions)
  let ctx = inputLayer(rawInput, memory);

  // 🔹 EARLY EXIT (e.g. asking name, confirmations, etc.)
  if (ctx.interrupt) {
    return outputLayer(ctx);
  }

  // 🔹 MAIN PIPELINE
  ctx = processingLayer(ctx);
  ctx = thinkingLayer(memory, ctx);
  ctx = intentNode(ctx);

  // 🔒 SAFETY GUARD (keep this here, it's orchestration safety)
  if (typeof ctx.intent !== "string") {
    console.error("❌ BROKEN INTENT:", ctx.intent);
    ctx.intent = "unknown";
  }

  // 🔹 ACTION
  ctx = handlerNode(ctx, memory, handlers);

  // 🔹 LEARNING + MEMORY + EVALUATION
  ctx = feedbackHook(ctx, memory);

  // 🔹 FINAL OUTPUT
  return outputLayer(ctx);
}
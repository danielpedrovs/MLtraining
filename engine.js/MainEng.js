import { inputLayer } from "../inputLayer/capture.js";
import { processingLayer } from "../processingLayer/process.js";
import { thinkingLayer } from "../brain/thinking.js";
import { intentNode } from "../intent.js";
import { handlerNode } from "../handlers/handlersNode.js";
import { outputLayer } from "../outputLayer/output.js";
import { evaluationNode } from "../brain/evaluation/evaluation.js";
import { sendFeedback } from "../feedback/feedbackhook.js";

export function runApp(rawInput, memory, handlers) {

  // 🔹 INPUT
  const inputData = inputLayer(rawInput);

  // 🔹 STORE NAME
  if (inputData.name) {
    const formatted =
      inputData.name.charAt(0).toUpperCase() + inputData.name.slice(1);
    memory.setContext("userName", formatted);
  }

  const userName = memory.getContext("userName");
  const askedName = memory.getContext("askedName");

  // 🔹 ASK NAME (only once)
  if (!userName && !askedName) {
    memory.setContext("askedName", true);

    return outputLayer({
      response: "Hi! What's your name?"
    });
  }

  // 🔹 INIT CONTEXT
  let ctx = {
    input: inputData,
    tokens: inputData.tokens,
    scores: [],
    intent: null,
    response: null,
    feedback: 1,
    context: memory.getContext() || {}
  };

  console.log("INPUT TYPE:", typeof ctx.input);
  console.log("INPUT VALUE:", ctx.input);

  // 🔹 HANDLE CONFIRMATION (YES / NO)
  const confirming = memory.getContext("confirmingIntent");

  if (confirming) {
    const text = inputData.clean;

    if (["yes", "yeah", "yep", "ok"].includes(text)) {
      const confirmedIntent = memory.getContext("lastIntent");

      memory.setContext("confirmingIntent", false);

      ctx.intent = confirmedIntent;

      ctx = handlerNode(ctx, memory, handlers);
      return outputLayer(ctx);
    }

    if (["no", "nope", "nah"].includes(text)) {
      memory.setContext("confirmingIntent", false);

      return outputLayer({
        response: userName
          ? `${userName}, alright — can you rephrase what you need?`
          : "Alright — can you rephrase what you need?"
      });
    }
  }

  // 🔹 MAIN PIPELINE
  ctx = processingLayer(ctx);
  ctx = thinkingLayer(memory, ctx);
  ctx = intentNode(ctx);

  // 🔒 HARD GUARD
  if (typeof ctx.intent !== "string") {
    console.error("❌ BROKEN INTENT AFTER intentNode:", ctx.intent);
    ctx.intent = "unknown";
  }

  // 🔹 CONFIRMATION STEP (LOW CONFIDENCE / UNKNOWN)
  const lastIntent = memory.getContext("lastIntent");

  if ((ctx.intent === "unknown" || ctx.lowConfidence) && lastIntent) {
    memory.setContext("confirmingIntent", true);

    let response = `Just to confirm — are you asking about ${lastIntent}?`;

    if (userName) {
      response = `${userName}, ${response}`;
    }

    return outputLayer({ response });
  }

  // 🔹 HANDLER
  ctx = handlerNode(ctx, memory, handlers);

  // 🔹 FEEDBACK FLAG
  ctx.feedback = ctx.intent === "unknown" ? -1 : 1;

  // 🔹 SAFE MEMORY UPDATE
  if (ctx.intent !== "unknown") {
    memory.setContext("lastIntent", ctx.intent);
    memory.setContext("lastTopic", ctx.intent);
  }

  // 🔹 TURN COUNT
  let turnCount = memory.getContext("turnCount");

  if (typeof turnCount !== "number") {
    turnCount = 0;
  }

  memory.setContext("turnCount", turnCount + 1);

  // 🔹 EVALUATION
  ctx = evaluationNode(ctx);

  // 🔹 AUTO FEEDBACK
  sendFeedback(ctx.correct);

  // 🔹 PERSONALISE OUTPUT
  if (userName && ctx.response) {
    ctx.response = `${userName}, ${ctx.response}`;
  }

  // 🔹 FINAL OUTPUT
  return outputLayer(ctx);
}
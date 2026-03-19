import { inputLayer } from "../inputLayer/capture.js";
import { processingLayer } from "../processingLayer/process.js";
import { thinkingLayer } from "../brain/thinking.js";
import { intentNode } from "../intent.js";
import { handlerNode } from "../handlers/handlersNode.js"; // new wrapper
import { outputLayer } from "../outputLayer/output.js";
import { evaluationNode } from "../brain/evaluation/evaluation.js";
import { learnNode } from "../brain/LearningLayer/learnNode.js";


export function runApp(rawInput, memory, handlers) {
  let ctx = {
    input: rawInput,
    tokens: [],
    scores: [],
    intent: null,
    response: null,
    feedback: 1,
  context: memory.getContext() || {}
  };

  ctx = processingLayer(ctx);
  ctx = thinkingLayer(memory, ctx);
  ctx = intentNode(ctx);
  ctx = handlerNode(ctx, memory, handlers);
  ctx = evaluationNode(ctx);
  ctx = learnNode(ctx, memory);

  ctx.feedback = ctx.intent === "unknown" ? -1 : 1;

  memory.setContext("lastIntent", ctx.intent);

  return outputLayer(ctx);
}
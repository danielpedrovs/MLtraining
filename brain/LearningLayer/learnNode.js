import { getLastState } from "./engine/MainEng.js";
import { learningLayer } from "./brain/LearningLayer/learning.js";


function learningLayer(memory, feedback) {
  const last = memory.getLastActivation();

  last.forEach(node => {
    memory.updateStrength("cost", node, feedback * 0.5);
  });
}

const state = getLastState();

const stopWords = ["the", "a", "to", "is", "and"];

ctx.tokens.forEach(token => {
  if (stopWords.includes(token)) return;

  memory.updateStrength(token, ctx.intent, reward);
});

learningLayer(memory, state.nodes, +1); // positive feedback

export function learnNode(ctx, memory) {
  const reward = ctx.feedback ?? 1;

  // if unknown → skip (no learning yet)
  if (ctx.intent === "unknown") return ctx;

  const stopWords = ["the", "a", "to", "is", "and"];

  ctx.tokens.forEach(token => {
    if (stopWords.includes(token)) return;

    memory.updateStrength(token, ctx.intent, reward);
  });

  return ctx;
}
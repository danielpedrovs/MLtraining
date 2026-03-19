import fs from "fs";

const patterns = JSON.parse(
  fs.readFileSync(new URL("../data/patterns.json", import.meta.url))
);

const fallbackMap = {
  decorate: "paintQuantity",
  decorating: "paintQuantity",
  painting: "paintQuantity",
  walls: "paintQuantity",
  decoration: "paintQuantity"
};

const yesWords = ["yes", "yeah", "yep"];
const noWords = ["no", "nope"];

export function thinkingLayer(memory, ctx) {
  const scores = {};

  const { intents } = patterns;

  ctx.tokens.forEach(token => {
    for (const intent in intents) {
      const keywords = intents[intent].keywords || [];

      if (keywords.includes(token)) {
        scores[intent] = (scores[intent] || 0) + 2;
      }
    }

    // learned memory (still important!)
    const associations = memory.getAssociations(token);

    for (const intent in associations) {
      scores[intent] = (scores[intent] || 0) + associations[intent];
    }
  });

  // 🔥 phrase detection (VERY IMPORTANT)
  const text = ctx.input;

  for (const intent in intents) {
    const phrases = intents[intent].phrases || [];

    phrases.forEach(phrase => {
      if (text.includes(phrase)) {
        scores[intent] = (scores[intent] || 0) + 5;
      }
    });
  }

  ctx.scores = Object.entries(scores)
    .map(([intent, score]) => ({ intent, score }))
    .sort((a, b) => b.score - a.score);

  return ctx;
}
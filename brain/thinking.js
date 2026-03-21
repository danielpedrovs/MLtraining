import fs from "fs";
import { knowledge } from "../data/knowledge.js";

const patterns = JSON.parse(
  fs.readFileSync(new URL("../data/patterns.json", import.meta.url))
);

export function thinkingLayer(memory, ctx) {
  const scores = {};
  const { intents } = patterns;

  const tokens = ctx.input.tokens.map(t => t.toLowerCase());
  const text = ctx.input.clean;

  // 🔥 detect negative intent early
  const isNegative = tokens.includes("no") || tokens.includes("not");

  let matchedIntent = false;

  // 🔹 KEYWORD SCORING
  tokens.forEach(token => {
    for (const intent in intents) {
      const keywords = intents[intent].keywords || [];

      if (keywords.includes(token)) {
        let value = 2;

        if (isNegative) value = -2; // invert meaning

        scores[intent] = (scores[intent] || 0) + value;
        matchedIntent = true;
      }
    }

    // 🔹 LEARNING (WEAK INFLUENCE)
    const associations = memory.getAssociations(token) || {};

    for (const intent in associations) {
      if (matchedIntent) {
        scores[intent] =
          (scores[intent] || 0) + associations[intent] * 0.2;
      }
    }
  });

  // 🔹 PHRASE DETECTION (STRONGER SIGNAL)
  for (const intent in intents) {
    const phrases = intents[intent].phrases || [];

    phrases.forEach(phrase => {
      if (text.includes(phrase)) {
        let value = 3;

        if (isNegative) value = -3;

        scores[intent] = (scores[intent] || 0) + value;
        matchedIntent = true;
      }
    });
  }

  // 🔥 SENTIMENT (optional but useful)
  const { positive, negative } = knowledge;

  if (tokens.some(t => positive.keywords.includes(t))) {
    ctx.sentiment = "positive";
  }

  if (tokens.some(t => negative.keywords.includes(t))) {
    ctx.sentiment = "negative";
  }

  // 🔹 SORT SCORES
  ctx.scores = Object.entries(scores)
    .map(([intent, score]) => ({ intent, score }))
    .sort((a, b) => b.score - a.score);

  // 🔹 DEBUG (optional — remove later)
  console.log("TOKENS:", tokens);
  console.log("SCORES:", ctx.scores);

  return ctx;
}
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

  // 🔹 SIGNAL DETECTION (centralised)
  const { positive, negative } = knowledge;

  ctx.signal = null;

  if (tokens.some(t => positive.keywords.includes(t))) {
    ctx.signal = "positive";
  }

  if (tokens.some(t => negative.keywords.includes(t))) {
    ctx.signal = "negative";
  }

  const isNegative = ctx.signal === "negative";

  // 🔹 KEYWORD SCORING
  tokens.forEach(token => {
    for (const intent in intents) {
      const keywords = intents[intent].keywords || [];

      if (keywords.includes(token)) {
        const value = isNegative ? -2 : 2;

        scores[intent] = (scores[intent] || 0) + value;
      }
    }

    // 🔹 LEARNING (local influence only)
    const associations = memory.getAssociations(token) || {};

    for (const intent in associations) {
      scores[intent] =
        (scores[intent] || 0) + associations[intent] * 0.2;
    }
  });

  // 🔹 PHRASE DETECTION (more precise)
  for (const intent in intents) {
    const phrases = intents[intent].phrases || [];

    phrases.forEach(phrase => {
      const words = phrase.split(" ");

      const match = words.every(w => tokens.includes(w));

      if (match) {
        const value = isNegative ? -3 : 3;

        scores[intent] = (scores[intent] || 0) + value;
      }
    });
  }

  if (knowledge.smallTalk.keywords.some(k => text.includes(k))) {
  scores["smallTalk"] = (scores["smallTalk"] || 0) + 5;
}

  // 🔹 SORT SCORES
  ctx.scores = Object.entries(scores)
    .map(([intent, score]) => ({ intent, score }))
    .sort((a, b) => b.score - a.score);

  // 🔹 DEBUG
  console.log("TOKENS:", tokens);
  console.log("SIGNAL:", ctx.signal);
  console.log("SCORES:", ctx.scores);

  const session = memory.getContext("session");

if (session && Object.keys(session).length > 0) {
  return ctx; // skip confirmation
}

  return ctx;
}
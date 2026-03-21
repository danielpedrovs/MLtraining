
export function learnNode(ctx, memory) {
  const reward = ctx.feedback ?? 1;

  if (!ctx.intent || ctx.intent === "unknown") return ctx;
    if (!ctx.correct) return ctx;

      const topScore = ctx.scores?.[0]?.score || 0;

  if (topScore < 2) return ctx; // avoid weak learning

 reward = 1;

  const stopWords = ["the", "a", "to", "is", "and", "how", "what", "i", "you"];

  // Learn tokens
  for (const token of ctx.tokens || []) {
    if (stopWords.includes(token)) continue;
if (token.length < 3) continue; // 🔥 avoid noise
    memory.updateStrength(token, ctx.intent, reward);
  }

  // Learn full phrase (VERY valuable)
 const phrase = ctx.input?.original?.toLowerCase();
  if (phrase && phrase.length < 100) {
    memory.updateStrength(phrase, ctx.intent, reward * 2);
  }

  return ctx;
}
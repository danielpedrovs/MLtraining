export function learningLayer(memory, ctx, feedback) {
  const intent = ctx.intent;

  ctx.tokens.forEach(token => {
    memory.updateStrength(token, intent, feedback);
  });
}
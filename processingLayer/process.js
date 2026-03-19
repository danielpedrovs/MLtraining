

export function processingLayer(ctx) {
  ctx.input = ctx.input.toLowerCase().trim();
  ctx.tokens = ctx.input.split(" ");

  // 🔥 detect dimensions
  ctx.hasDimensions = /\d+\s*by\s*\d+/.test(ctx.input);
  
 // 🔥 detect dimensions pattern

  if (/\d+\s*by\s*\d+/.test(ctx.input)) {
    ctx.hasDimensions = true;
  }
  return ctx;
}
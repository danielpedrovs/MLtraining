export function processingLayer(ctx) {
  const text = ctx.input.clean;

  ctx.tokens = text.split(/\s+/);

  // 🔹 Dimension detection
  const dimensionRegex = /(\d+(\.\d+)?)\s*(by|x)\s*(\d+(\.\d+)?)/i;
  const match = text.match(dimensionRegex);

  if (match) {
    ctx.hasDimensions = true;

    const width = parseFloat(match[1]);
    const height = parseFloat(match[4]);

    ctx.dimensions = { width, height };
    ctx.area = width * height;
  } else {
    ctx.hasDimensions = false;
  }

  return ctx;
}
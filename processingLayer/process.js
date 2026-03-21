export function processingLayer(ctx) {
  const text = ctx.input.clean; // ✅ use clean string

  ctx.tokens = text.split(/\s+/);

  const dimensionRegex = /(\d+(\.\d+)?)\s*(by|x)\s*(\d+(\.\d+)?)/i;
  const match = text.match(dimensionRegex);

  if (match) {
    ctx.hasDimensions = true;
    ctx.dimensions = {
      width: parseFloat(match[1]),
      height: parseFloat(match[4])
    };
    ctx.area = ctx.dimensions.width * ctx.dimensions.height;
  } else {
    ctx.hasDimensions = false;
  }

   const tokens = ctx.input.tokens;

  // 🔢 Extract dimensions
  const numbers = tokens.filter(t => !isNaN(t)).map(Number);

  if (tokens.includes("by") && numbers.length >= 2) {
    ctx.dimensions = {
      width: numbers[0],
      length: numbers[1],
      height: 2.4 // default
    };
  }

  return ctx;
}

  

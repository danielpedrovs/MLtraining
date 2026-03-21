import { handlePaintFlow } from "../flows/paintFlows.js";
import { calculatePaint } from "../domain/calculator.js";
import { session } from "../core/session.js";

export function paintService(ctx) {

  if (!ctx.dimensions) {
    return "Tell me the wall size (e.g. 3 by 2.4).";
  }

  const { width, length, height } = ctx.dimensions;

  const result = calculatePaint({
    width,
    length,
    height,
    includeCeiling: ctx.includeCeiling ?? true
  });

  let litersinResponse = result.litresPerCoat.toFixed(1);

  return `You need about ${litersinResponse} litres per coat.`;

  
}


import { calculatePaint } from "../domain/calculator.js";
import { buildResponse } from "../brain/language/responsebuilder.js";
import { knowledge } from "../data/knowledge.js";

export function paintService(ctx) {

  // ✅ Guard (missing data)
  if (!ctx.dimensions) {
    return {
      response: "Tell me the room size (e.g. 3m x 4m x 2.4m).",
      missing: "dimensions"
    };
  }

  // ✅ Safe destructuring
  const { width, length, height } = ctx.dimensions;

  const result = calculatePaint({
    width,
    length,
    height,
    includeCeiling: ctx.includeCeiling ?? true
  });

  const litres = result.litresPerCoat.toFixed(1);

  // ✅ Final response
 return {
  response: buildResponse(
    knowledge.paintQuantity.responses.result,
    { litres }
  )}
}
import { handlePaintFlow } from "../flows/paintFlows.js";
import { calculatePaint } from "../domain/calculator.js";
import { session } from "../core/session.js";
import { buildResponse } from "../brain/language/responsebuilder.js";
import { knowledge } from "../data/knowledge.js";

export function paintService(ctx) {



  const { width, length, height } = ctx.dimensions;

  const result = calculatePaint({
    width,
    length,
    height,
    includeCeiling: ctx.includeCeiling ?? true
  });

  let litersinResponse = result.litresPerCoat.toFixed(1);

  return buildResponse(
    knowledge.paintQuantity.responses.result,
    { litres }
  );

  
}


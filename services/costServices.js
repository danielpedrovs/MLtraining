import { calculatePaint } from "../domain/calculator.js";
import { estimateLabourCost, formatMoney, getDefaultRatePerM2 } from "../domain/costLibrary.js";
import { buildResponse } from "../brain/language/responsebuilder.js";
import { knowledge } from "../data/knowledge.js";

export function costService(ctx) {

  if (!ctx.dimensions) {
    return {
      response: "Tell me the room size first (e.g. 3 by 4).",
      missing: "dimensions"
    };
  }

  const result = calculatePaint({
    ...ctx.dimensions,
    includeCeiling: ctx.includeCeiling ?? true
  });

  if (result.error) {
    return { response: result.error };
  }

  // 🔹 use shared domain output
  const area = result.totalArea;

  const rate = ctx.ratePerM2 || getDefaultRatePerM2();

  const total = estimateLabourCost(area, rate);

  return {
    response: buildResponse(
      knowledge.costEstimate?.responses?.result || 
      ["Estimated labour cost is {total}."],
      {
        total: formatMoney(total),
        rate
      }
    )
  };
}
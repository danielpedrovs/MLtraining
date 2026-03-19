import { handlePaintFlow } from "../flows/paintFlows.js";
import { session } from "../core/session.js";

export function paintService(message) {
  const result = handlePaintFlow(message, session);

  if (typeof result === "string") return result;

  return `Paintable surfaces:

walls: ${result.wallsArea.toFixed(1)} m²
ceiling: ${result.ceilingArea.toFixed(1)} m²
total: ${result.totalArea.toFixed(1)} m²

You need:
• ${result.litresPerCoat.toFixed(1)}L per coat`;
}
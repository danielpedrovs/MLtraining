import { calculatePaint } from "../domain/calculator.js";
import { extractDimensions } from "../domain/parser.js";
import { paintService } from "../services/paintServices.js";

export function handlePaintFlow(message, session) {

  const msg = message.toLowerCase();

  // 🔹 STEP 1: extract dimensions anytime
  const dims = extractDimensions(message);

  if (dims) {
    session.dimensions = dims;
  }

  // 🔹 STEP 2: ask for dimensions if missing
  if (!session.dimensions) {
    session.activeFlow = "paint";
    return "Tell me the wall size (e.g. 3 by 2.4).";
  }

  // 🔹 STEP 3: ask ceiling preference
  if (session.includeCeiling === null || session.includeCeiling === undefined) {

    if (msg.includes("yes")) {
      session.includeCeiling = true;
    } else if (msg.includes("no")) {
      session.includeCeiling = false;
    } else {
      session.activeFlow = "paint";
      return "Do you want to include the ceiling? (yes/no)";
    }
  }
  const ctx = {
  dimensions: session.dimensions,
  includeCeiling: session.includeCeiling
};

return paintService(ctx);

  // 🔹 STEP 4: calculate
  const { width, length, height, walls } = session.dimensions;

  const result = calculatePaint({
    width,
    length: length || width,
    height: height || 2.4,
    walls: walls || 1,
    includeCeiling: session.includeCeiling
  });

  // 🔹 STEP 5: reset flow (IMPORTANT)
  session.dimensions = null;
  session.includeCeiling = null;
  session.activeFlow = null;

  return result;
}

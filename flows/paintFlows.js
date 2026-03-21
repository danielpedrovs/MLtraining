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

  // 🔹 STEP 4: call service (FINAL STEP)
  const ctx = {
    dimensions: session.dimensions,
    includeCeiling: session.includeCeiling
  };

  const response = paintService(ctx);

  // 🔹 STEP 5: reset flow (CRITICAL)
 session.includeCeiling = null;
session.activeFlow = null;
  session.includeCeiling = null;
  session.activeFlow = null;

  

  return response;
}



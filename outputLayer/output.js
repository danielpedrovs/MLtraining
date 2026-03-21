import { language } from "../brain/language/language.js";
import { buildResponse } from "../brain/language/responsebuilder.js";
import { knowledge } from "../data/knowledge.js";


function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function outputLayer(ctx) {

  let response = ctx.response || "";

  const userName = ctx.context?.userName;

  // 🔹 personalise
  if (userName && response) {
    response = `${userName}, ${response}`;
  }

  // 🔹 unknown handling
 if (ctx.intent === "unknown") {
const part1 = buildResponse(
  knowledge?.unknown?.responses || ["Sorry, I didn't catch that."]
);

if (ctx.input.original === "__idle_help__") {
  return "Would you like help with anything else?";
}

  const part2 = buildResponse(knowledge.unknown.help);

  return `${part1} ${part2}`;
}

  // 🔹 guidance for paint
  if (ctx.intent === "paintQuantity" && !ctx.hasDimensions) {
    response += ` ${random(language.suggestions)} '3 by 4'.`;
  }


 return response;
}
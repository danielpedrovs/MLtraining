import { knowledge } from "../data/knowledge.js";

export function unknownService(input) {

    // 🛡️ safety guard
  if (!input || typeof input !== "object") {
    return "Sorry, I didn't understand.";
  }

const text = input.clean;
const tokens = input.tokens;

  for (let key in knowledge) {
    let problem = knowledge[key];

    if (!problem.materials || !problem.steps) continue;

    for (let word of problem.keywords) {

      if (tokens.includes(word)) {
        return "I found a related solution.";
      }

      if(text.includes(word)) {
        return "I found a related solution.";
      }
    }
  }

  return "Sorry, I didn't understand.";
}
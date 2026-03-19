import { knowledge } from "../data/knowledge.js";

export function unknownService(message) {
  for (let key in knowledge) {
    let problem = knowledge[key];

    if (!problem.materials || !problem.steps) continue;

    for (let word of problem.keywords) {
      if (message.includes(word)) {
        return "I found a related solution.";
      }
    }
  }

  return "Sorry, I didn't understand.";
}
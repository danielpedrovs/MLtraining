import { runApp } from "./engine.js/MainEng.js";
import { GraphMemory } from "./memoryLayer/GraphMemory.js";
import { handlers } from "./handlers/handlers.js";

const memory = new GraphMemory();

const tests = [
  "how much to paint a room",
  "how long does it take",
  "paint wall white",
  "price for painting",
  "hello", "decorate", "3 by 4", "paint a room 3 by 4","no","yes","no", "hello", "how are you doing?"
];

tests.forEach(input => {
  console.log("USER:", input);

  const response = runApp(input, memory, handlers);

  console.log("AI:", response);
  console.log("------------------------");
});

console.log("DEBUG:", {
  intent: ctx.intent,
  score: ctx.scores?.[0],
  correct: ctx.correct
});
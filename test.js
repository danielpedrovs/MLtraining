import { runApp } from "./engine.js/MainEng.js";
import { GraphMemory } from "./memoryLayer/GraphMemory.js";
import { handlers } from "./handlers/handlers.js";

const memory = new GraphMemory();

const tests = [
   "hello",
   "Daniel",
  "how much to paint a room",
  "3 by 4",
  "no time estimation",
  "colour suggestions",
  "how long does it take",
  "hello", "decorate","Hi", 
  "3 by 4", "paint a room 3 by 4", 
  "how are you doing?", 
];

tests.forEach(input => {
  console.log("USER:", input);

  const response = runApp(input, memory, handlers);

  console.log("AI:", response);
  console.log("------------------------");
});
/*
console.log("DEBUG:", {
  intent: ctx.intent,
  score: ctx.scores?.[0],
  correct: ctx.correct
});*/
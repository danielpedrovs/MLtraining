import { runApp } from "./engine.js/MainEng.js";
import { GraphMemory } from "./memoryLayer/GraphMemory.js";
import { handlers } from "./handlers/handlers.js";

const memory = new GraphMemory();

const tests = [
   "hello",
   "Daniel",
  "I want to know how much paint do i need to paint a room?",
  "3 by 4",
  "I want time estimative to paint a room  3 by 4",
  " 3 by 4",
  "I need some colour suggestions",
   "bedroom",
  "classic",
 "bright",
 "End of tenancy",
  "how long does it take to paint this",
  "hello", " I want to decorate my son's bedroom",
  " its 4 walls 5 by 2.4",
  "hi",
  "how are you doing?", 
  "I have crack in my wall",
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
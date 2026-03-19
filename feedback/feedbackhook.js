import { learningLayer } from "../brain/LearningLayer/learning.js";
import { GraphMemory } from "../memoryLayer/GraphMemory.js";

let memoryInstance = null;
let lastState = null;

export function initFeedback(memory, stateRef) {
  memoryInstance = memory;
  lastState = stateRef;
}

export function sendFeedback(isPositive) {
  const value = isPositive ? 1 : -1;

  if (!memoryInstance || !lastState) return;

  learningLayer(memoryInstance, lastState.nodes, value);
}
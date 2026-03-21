import fs from "fs";
import { MemoryInterface } from "./memoInterface.js";

export class GraphMemory extends MemoryInterface {

  constructor() {
    super();


    this.filePath = "./memoryLayer/memory.json";

    try {
      const data = fs.readFileSync(this.filePath);
      this.memory = JSON.parse(data);
    } catch {
      this.memory = {
        associations: {},
        lastActivation: [],
        context: {}
      };
    }
  }

  getAssociations(trigger) {
    return this.memory.associations[trigger] || {};
  }

  updateStrength(token, intent, value) {
  if (!this.memory.associations[token]) {
    this.memory.associations[token] = {};
  }

  if (!this.memory.associations[token][intent]) {
    this.memory.associations[token][intent] = 0;
  }

  this.memory.associations[token][intent] += value;
  this.save(); // 🔥 persist
}

getContext(key) {
  if (!key) return this.memory.context;
  return this.memory.context[key];
}

setContext(key, value) {

  // allow primitives only
  const allowedTypes = ["string", "number", "boolean"];

  if (!allowedTypes.includes(typeof value)) {
    console.warn(`⚠️ Skipping non-serializable context: ${key}`);
    return;
  }

  this.memory.context[key] = value;
  this.save();
}
  save() {
  fs.writeFileSync(
    this.filePath,
    JSON.stringify(this.memory, null, 2)
  );
}

}



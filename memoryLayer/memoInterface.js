export class MemoryInterface {
  getAssociations(trigger) {
    throw new Error("Not implemented");
  }

  updateStrength(trigger, node, delta) {
    throw new Error("Not implemented");
  }

  getLastActivation() {
    throw new Error("Not implemented");
  }

  setLastActivation(nodes) {
    throw new Error("Not implemented");
  }

  getContext() {
    throw new Error("Not implemented");
  }

  setContext(key, value) {
    throw new Error("Not implemented");
  }
}
import { problems } from "../data/problems.js";

export function problemService(type) {
  const p = problems[type];

  return `Materials:
${p.materials.map(m => "- " + m).join("\n")}

Steps:
${p.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`;
}
export function buildResponse(templateInput, variables = {}) {

  if (!templateInput) return "";

  // ✅ Step 1: pick template (array or single)
  let template = Array.isArray(templateInput)
    ? templateInput[Math.floor(Math.random() * templateInput.length)]
    : templateInput;

  // ✅ Step 2: normalize object → string
  if (typeof template === "object") {
    template = `${template.text || ""} ${template.hint || ""}`.trim();
  }

  // ✅ Step 3: ensure string
  if (typeof template !== "string") {
    template = String(template);
  }

  // ✅ Step 4: inject variables
  let output = template;

  for (const key in variables) {
    output = output.replace(new RegExp(`\\{${key}\\}`, "g"), variables[key]);
  }

  return output;
}
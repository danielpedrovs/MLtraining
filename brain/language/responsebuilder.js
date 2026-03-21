export function buildResponse(templateArray, variables = {}) {

  if (!templateArray || templateArray.length === 0) return "";

  const template =
    templateArray[Math.floor(Math.random() * templateArray.length)];

  let output = template;

  // 🔹 inject variables
  for (const key in variables) {
    output = output.replace(`{${key}}`, variables[key]);
  }

  return output;
}
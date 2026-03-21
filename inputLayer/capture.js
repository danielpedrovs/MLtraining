export function inputLayer(rawInput) {
  const clean = rawInput
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, "");

  const tokens = clean.split(/\s+/);

  const name = extractName(clean);

  return {
    original: rawInput,
    clean,
    tokens,
    name // 👈 return it, don’t store it
  };
}

function extractName(text) {
  // full sentence
  let match = text.match(/(i am|i'm|my name is)\s+([a-z]+)/i);
  if (match) return match[2];

  // 🔥 single word name (Daniel)
  if (text.split(" ").length === 1 && /^[a-z]+$/i.test(text)) {
    return text;
  }

  return null;
}
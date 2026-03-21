export function inputLayer(rawInput) {
  const clean = rawInput
    .toLowerCase()
     .replace(",", ".")
     .replace(/(\d)\s*\.\s*(\d)/g, "$1.$2")
     .trim();
  

  const tokens = clean.split(/\s+/);

  const name = extractName(clean, rawInput); // ✅ FIXED
  return {
    input: {
      original: rawInput,
      clean,
      tokens
    },
    tokens,        // optional shortcut
    intent: null,
    response: null,
    scores: []
  };
}

function extractName(text, original) {
  const match = text.match(/(i am|i'm|my name is)\s+([a-z]+)/i);
  if (match) return match[2];

  const words = original.trim().split(" ");

  if (words.length === 1) {
    const word = words[0];

    const isCapitalised =
      word[0] === word[0].toUpperCase() &&
      word.slice(1) === word.slice(1).toLowerCase();

    const blacklist = ["hello", "hi", "hey", "decorate", "paint"];

    if (isCapitalised && !blacklist.includes(text)) {
      return text;
    }
  }

  return null;
}
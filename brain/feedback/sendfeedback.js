// Simple in-memory store (you can later replace with DB or JSON file)
const feedbackStore = [];

export function sendFeedback(data) {
  if (!data) return;

  const entry = {
   timestamp: new Date().toISOString(),
    input: data.input || "",
    tokens: data.tokens || [],
    intent: data.intent || "unknown",
    score: data.score ?? 0,
    correct: data.correct ?? false,
    feedback: data.feedback ?? 0,
    response: data.response || ""
  };

  feedbackStore.push(entry);

  // 🔍 Debug (optional)
  console.log("📊 Feedback stored:", entry);
}

// Optional helper (future use)
export function getFeedbackStore() {
  return feedbackStore;
}
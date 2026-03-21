// Simple in-memory store (you can later replace with DB or JSON file)
const feedbackStore = [];

export function sendFeedback(data) {
  if (!data) return;

  const entry = {
    timestamp: new Date().toISOString(),
    input: data.input || "",
    intent: data.intent || "unknown",
    correct: data.correct ?? false,
    feedback: data.feedback ?? 0
  };

  feedbackStore.push(entry);

  // 🔍 Debug (optional)
  console.log("📊 Feedback stored:", entry);
}

// Optional helper (future use)
export function getFeedbackStore() {
  return feedbackStore;
}
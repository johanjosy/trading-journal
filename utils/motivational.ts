const quotes = [
  "Consistency builds edge.",
  "Discipline compounds.",
  "Record the truth, improve the outcome.",
  "Professionals review. Amateurs react.",
  "The journal is the mirror. Look honestly.",
  "Small data, over time, becomes insight.",
  "Every entry is a rep. Reps build skill.",
  "Trust the process. Track the process.",
];

export function getRandomQuote(): string {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
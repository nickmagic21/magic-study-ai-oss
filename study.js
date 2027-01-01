"use strict";

function parseTranscript(text) {
  if (typeof text !== "string" || text.length > 200000) {
    throw new Error("Use up to 200,000 characters.");
  }
  const lines = text.split(/\r\n?|\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length || lines.length > 1000 || lines.some(line => line.length > 4000)) {
    throw new Error("Use 1–1,000 nonempty lines, up to 4,000 characters each.");
  }
  return lines.map((line, index) => {
    const match = /^\[((?:\d{1,2}:)?[0-5]?\d:[0-5]\d)\]\s+(.+)$/.exec(line);
    const original = match ? match[2] : line;
    return { label: match ? match[1] : "Line " + (index + 1), original,
      text: original, note: "", question: "", learned: false };
  });
}

function matches(item, query) {
  return [item.label, item.text, item.note, item.question].some(value =>
    value.toLowerCase().includes(query.trim().toLowerCase()));
}

function exportNotes(items) {
  return items.map(item => {
    const lines = [item.label + " | " + item.text];
    if (item.note) lines.push("Note: " + item.note);
    if (item.question) lines.push("Q: " + item.question, item.learned ? "Reviewed" : "Practice");
    return lines.join("\n");
  }).join("\n\n");
}

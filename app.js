"use strict";

const byId = id => document.getElementById(id);
let items = [];
let practicing = false;

function add(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function render() {
  const results = byId("results");
  results.replaceChildren();
  byId("practice").textContent = practicing ? "Back to notes" : "Practice cards";
  const cards = items.filter(item => item.question.trim());
  const visible = (practicing ? cards : items).filter(item => matches(item, byId("query").value));
  byId("progress").textContent = visible.length + " shown · " +
    cards.filter(item => item.learned).length + " of " + cards.length + " cards reviewed";
  if (!visible.length) add(results, "p", "Clear the search or add a question in notes.");
  for (const item of visible) {
    const row = add(results, "article", "");
    add(row, "strong", item.label);
    if (practicing) {
      add(row, "p", item.question);
      const answer = add(row, "details", "");
      add(answer, "summary", "Show passage and note");
      add(answer, "p", item.text);
      add(answer, "p", item.note);
      add(answer, "button", item.learned ? "Practice again" : "Mark reviewed").onclick = () => {
        item.learned = !item.learned;
        render();
      };
      continue;
    }
    const original = add(row, "details", "");
    add(original, "summary", "Original passage");
    add(original, "p", item.original);
    for (const [field, caption] of [["text", "Correction"], ["note", "Note"], ["question", "Card question"]]) {
      const input = add(add(row, "label", caption), "textarea", "");
      input.value = item[field];
      input.maxLength = field === "text" ? 4000 : 500;
      input.spellcheck = false;
      input.autocomplete = "off";
      input.oninput = () => {
        item[field] = input.value;
        item.learned = false;
      };
      input.onchange = () => { byId("progress").textContent = "Edits in memory · switch views to refresh counts"; };
    }
  }
}

byId("start").onclick = () => {
  try {
    const next = parseTranscript(byId("source").value);
    if (items.length && !confirm("Replace all passages and notes?")) return;
    items = next;
    byId("source").value = "";
    byId("status").textContent = "";
    byId("workspace").hidden = false;
    byId("query").value = "";
    practicing = false;
    render();
  } catch {
    byId("status").textContent = "Check input limits in the README.";
  }
};
byId("query").oninput = render;
byId("practice").onclick = () => {
  practicing = !practicing;
  byId("query").value = "";
  render();
};
byId("save").onclick = () => {
  if (!confirm("Save all corrected passages, questions and notes to your downloads?")) return;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([exportNotes(items)], { type: "text/plain;charset=utf-8" }));
  link.download = "study-notes.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
};

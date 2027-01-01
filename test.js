"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const elements = new Map();
function element(tag) {
  return {
    tag, children: [], value: "",
    append(child) { this.children.push(child); },
    replaceChildren() { this.children = []; },
    click() { this.onclick(); }
  };
}
for (const match of html.matchAll(/id="([a-z]+)"/g)) elements.set(match[1], element(match[1]));
const get = id => elements.get(id);
const context = vm.createContext({
  document: { getElementById: get, createElement: element },
  confirm: () => false
}, { codeGeneration: { strings: false, wasm: false } });
for (const file of ["study.js", "app.js"]) {
  assert.ok(html.includes('src="' + file + '"'));
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { timeout: 1000 });
}
const { parseTranscript, exportNotes } = context;
for (const bad of [" ", "a".repeat(4001), "x\n".repeat(1001), "a".repeat(200001)]) {
  assert.throws(() => parseTranscript(bad));
}
assert.equal(parseTranscript("x".repeat(4000)).length, 1);
get("source").value = "[01:03] Example\r\n<img onerror=alert(1)>";
get("start").click();
const rows = () => get("results").children;
assert.equal(rows().length, 2);
assert.equal(rows()[0].children[0].textContent, "01:03");
assert.equal(rows()[1].children[2].children[0].value, "<img onerror=alert(1)>");
const fields = rows()[0].children.slice(2);
for (const [index, value] of ["Edited", "Reminder", "What changed?"].entries()) {
  const input = fields[index].children[0];
  input.value = value;
  input.oninput();
}
get("query").value = "REMINDER";
get("query").oninput();
assert.equal(rows().length, 1);
get("practice").click();
assert.equal(rows()[0].children[2].children[1].textContent, "Edited");
rows()[0].children[2].children[3].click();
assert.match(get("progress").textContent, /1 of 1/);
get("source").value = "Replace";
get("start").click();
assert.match(vm.runInContext("exportNotes(items)", context), /Edited\nNote: Reminder\nQ: What changed\?\nReviewed/);
assert.equal(exportNotes(parseTranscript("Plain")), "Line 1 | Plain");
console.log("Core and simulated UI checks passed");

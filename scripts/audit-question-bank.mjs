import fs from "node:fs";

const questions = JSON.parse(fs.readFileSync(new URL("../data/questions.json", import.meta.url), "utf8"));
const categories = ["general","science","technology","history","geography","math","nature","culture","sports","trivia","economics"];
const totals = Object.fromEntries(categories.map((name) => [name, 0]));
const seen = new Map();
const duplicates = [];
const duplicateIds = [];
const invalidCategories = [];

for (const [index, item] of questions.entries()) {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    invalidCategories.push({ index, category: "invalid-record" });
    continue;
  }
  if (totals[item.category] !== undefined) totals[item.category] += 1;
  else invalidCategories.push({ index, category: item.category });
  for (const language of ["id", "en"]) {
    const text = item.question?.[language];
    if (typeof text !== "string" || !text.trim()) continue;
    const normalized = text.toLocaleLowerCase().replace(/\s+/g, " ").trim();
    const key = language + ":" + normalized;
    const prior = seen.get(key);
    if (prior) {
      duplicates.push({
        language,
        firstIndex: prior.index,
        firstId: prior.id,
        duplicateIndex: index,
        duplicateId: item.id,
        category: item.category,
        text
      });
    } else {
      seen.set(key, { index, id: item.id });
    }
  }
}

const idCounts = new Map();
for (const item of questions) {
  if (typeof item?.id === "string" && item.id.trim()) {
    idCounts.set(item.id, (idCounts.get(item.id) || 0) + 1);
  }
}
for (const [id, count] of idCounts) {
  if (count > 1) duplicateIds.push({ id, count });
}

console.log("TRIVION QUESTION BANK AUDIT");
console.log("Total records:", questions.length);
console.log("Unique IDs:", new Set(questions.map((item) => item.id)).size);
console.log("\nCategory totals:");
for (const category of categories) {
  console.log(category + ": " + totals[category] + "/800 (gap " + Math.max(0, 800 - totals[category]) + ")");
}
console.log("\nDuplicate text occurrences:", duplicates.length);
for (const duplicate of duplicates) {
  console.log(
    "[" + duplicate.language + "] " +
    duplicate.firstId + " (index " + duplicate.firstIndex + ") -> " +
    duplicate.duplicateId + " (index " + duplicate.duplicateIndex + ") | " +
    duplicate.category + " | " + duplicate.text
  );
}
if (duplicates.length || duplicateIds.length || invalidCategories.length || categories.some((category) => totals[category] > 800)) {
  process.exitCode = 1;
} else {
  console.log("\nAUDIT PASS: all category totals and question texts are unique.");
}

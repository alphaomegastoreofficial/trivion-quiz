import fs from "node:fs";
import process from "node:process";

const FILE = new URL("../data/questions.json", import.meta.url);
const TARGET_PER_CATEGORY = 800;
const RELEASE_VALIDATION = process.env.TRIVION_RELEASE_VALIDATION === "true" || process.argv.includes("--release");
const CATEGORY_PREFIXES = {
  general: "GEN", science: "SCI", technology: "TEC", history: "HIS",
  geography: "GEO", math: "MAT", nature: "NAT", culture: "CUL",
  sports: "SPO", trivia: "TRI", economics: "ECO"
};
const CATEGORIES = Object.keys(CATEGORY_PREFIXES);
const REQUIRED_LANGUAGES = ["id", "en"];
const OPTION_KEYS = ["A", "B", "C", "D"];
const errors = [];
const fail = (message) => errors.push(message);
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const hasText = (value) => typeof value === "string" && value.trim().length > 0;

let questions;
try {
  questions = JSON.parse(fs.readFileSync(FILE, "utf8"));
} catch (error) {
  console.error("GAGAL: data/questions.json bukan JSON yang valid.");
  console.error(error.message);
  process.exit(1);
}

if (!Array.isArray(questions)) {
  console.error("GAGAL: akar data/questions.json harus berupa array.");
  process.exit(1);
}

const counts = Object.fromEntries(CATEGORIES.map((category) => [category, 0]));
const ids = new Set();
const questionTexts = new Set();

for (const [index, item] of questions.entries()) {
  const label = "Soal indeks " + index;

  if (!isObject(item)) {
    fail(label + ": setiap soal harus berupa objek.");
    continue;
  }

  if (!hasText(item.id)) {
    fail(label + ": id wajib diisi.");
  } else {
    if (ids.has(item.id)) fail(label + ": ID duplikat " + item.id + ".");
    else ids.add(item.id);
    const expectedPrefix = CATEGORY_PREFIXES[item.category];
    if (expectedPrefix && !item.id.startsWith(expectedPrefix + "-")) {
      fail(label + ": prefix ID harus " + expectedPrefix + "- untuk kategori " + item.category + ".");
    }
  }

  if (!CATEGORIES.includes(item.category)) {
    fail(label + ": kategori tidak dikenal (" + item.category + ").");
  } else {
    counts[item.category] += 1;
  }

  if (!["easy", "medium", "hard"].includes(item.difficulty)) {
    fail(label + ": difficulty harus easy, medium, atau hard.");
  }

  for (const field of ["question", "options", "explanation"]) {
    if (!isObject(item[field])) {
      fail(label + ": " + field + " harus berupa objek bilingual.");
      continue;
    }
    for (const lang of REQUIRED_LANGUAGES) {
      if (field === "options") continue;
      if (!hasText(item[field][lang])) {
        fail(label + ": " + field + "." + lang + " wajib diisi.");
      }
    }
  }

  if (isObject(item.question)) {
    for (const lang of REQUIRED_LANGUAGES) {
      const text = item.question[lang];
      if (hasText(text)) {
        const normalized = lang + ":" + text.toLocaleLowerCase().replace(/\s+/g, " ").trim();
        if (questionTexts.has(normalized)) fail(label + ": pertanyaan " + lang + " duplikat.");
        questionTexts.add(normalized);
      }
    }
  }

  if (!isObject(item.options)) {
    fail(label + ": options wajib berupa objek.");
  } else {
    for (const key of OPTION_KEYS) {
      if (!isObject(item.options[key])) {
        fail(label + ": opsi " + key + " wajib tersedia.");
        continue;
      }
      for (const lang of REQUIRED_LANGUAGES) {
        if (!hasText(item.options[key][lang])) {
          fail(label + ": options." + key + "." + lang + " wajib diisi.");
        }
      }
    }
  }

  if (!OPTION_KEYS.includes(item.answer)) {
    fail(label + ": answer harus A, B, C, atau D.");
  }

  if (item.requiresCalculation === true) {
    const solution = item.workedSolution;
    if (!isObject(solution)) {
      fail(label + ": soal hitungan wajib memiliki workedSolution.");
    } else {
      for (const field of ["formula", "result"]) {
        if (!isObject(solution[field])) {
          fail(label + ": workedSolution." + field + " wajib bilingual.");
          continue;
        }
        for (const lang of REQUIRED_LANGUAGES) {
          if (!hasText(solution[field][lang])) {
            fail(label + ": workedSolution." + field + "." + lang + " wajib diisi.");
          }
        }
      }
      if (!Array.isArray(solution.steps) || solution.steps.length === 0) {
        fail(label + ": workedSolution.steps harus berisi langkah penyelesaian.");
      } else {
        for (const [stepIndex, step] of solution.steps.entries()) {
          for (const lang of REQUIRED_LANGUAGES) {
            if (!hasText(step?.[lang])) {
              fail(label + ": langkah " + (stepIndex + 1) + " harus tersedia dalam " + lang + ".");
            }
          }
        }
      }
      if (solution.variables !== undefined && !isObject(solution.variables)) {
        fail(label + ": workedSolution.variables harus berupa objek bila digunakan.");
      }
    }
  }
}

for (const category of CATEGORIES) {
  if (counts[category] > TARGET_PER_CATEGORY) {
    fail("Kategori " + category + ": ditemukan " + counts[category] +
      " soal; batas maksimum " + TARGET_PER_CATEGORY + " terlampaui.");
  }
  if (RELEASE_VALIDATION && counts[category] !== TARGET_PER_CATEGORY) {
    fail("Kategori " + category + ": ditemukan " + counts[category] +
      " soal; target rilis tepat " + TARGET_PER_CATEGORY + ".");
  }
}

console.log("Ringkasan bank soal TRIVION");
console.log("Mode validasi:", RELEASE_VALIDATION ? "RILIS (tepat 800/kategori)" : "PRODUKSI (struktur dan batas maksimum)");
console.log("Total soal:", questions.length);
for (const category of CATEGORIES) {
  console.log("- " + category + ": " + counts[category] + "/" + TARGET_PER_CATEGORY);
}
console.log("ID unik:", ids.size);

if (errors.length > 0) {
  console.error("\nVALIDASI GAGAL (" + errors.length + " masalah):");
  for (const error of errors.slice(0, 100)) console.error("- " + error);
  if (errors.length > 100) console.error("- ... dan " + (errors.length - 100) + " masalah lainnya.");
  process.exit(1);
}

console.log(RELEASE_VALIDATION
  ? "\\nVALIDASI RILIS LULUS: tepat 800 soal pada setiap kategori."
  : "\\nVALIDASI PRODUKSI LULUS: struktur valid dan tidak ada kategori yang melampaui 800 soal.");

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const historyPath = path.resolve(here, "../data/history.json");

export async function readHistory() {
  try {
    const content = await fs.readFile(historyPath, "utf8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function saveResult(result) {
  const history = await readHistory();
  history.push({ ...result, date: new Date().toISOString() });
  await fs.writeFile(historyPath, JSON.stringify(history, null, 2) + "\n");
}

export async function showHistory() {
  const history = await readHistory();

  if (history.length === 0) {
    console.log("\nNo typing tests recorded yet.");
    return;
  }

  console.log("\nRecent results:");
  for (const [index, item] of history.slice(-10).reverse().entries()) {
    console.log(
      `${index + 1}. ${item.wpm} WPM | ${item.accuracy}% accuracy | ${item.elapsedSeconds}s | ${new Date(item.date).toLocaleString()}`
    );
  }

  const best = Math.max(...history.map(item => item.wpm));
  console.log(`\nBest speed: ${best} WPM`);
}

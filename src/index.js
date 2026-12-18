import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { getRandomParagraph } from "./utils/text-generator.js";
import { calculateStats } from "./services/stats.service.js";
import { saveResult, showHistory } from "./services/history.service.js";

const rl = readline.createInterface({ input, output });

async function startTypingTest() {
  const target = getRandomParagraph();

  console.log("\nType the paragraph below, then press Enter when finished.\n");
  console.log(`  ${target}\n`);

  await rl.question("Press Enter when you are ready...");
  const start = performance.now();
  const typed = await rl.question("\nStart typing: ");
  const elapsedSeconds = (performance.now() - start) / 1000;

  const stats = calculateStats(target, typed, elapsedSeconds);

  console.log("\n========== TEST RESULTS ==========");
  console.log(`Speed:              ${stats.wpm} WPM`);
  console.log(`Accuracy:           ${stats.accuracy}%`);
  console.log(`Correct characters: ${stats.correctChars}`);
  console.log(`Incorrect chars:    ${stats.incorrectChars}`);
  console.log(`Total characters:   ${stats.totalChars}`);
  console.log(`Elapsed time:       ${stats.elapsedSeconds}s`);
  console.log("==================================");

  await saveResult(stats);
  console.log("Result saved.");
}

async function main() {
  console.log("\n========== TYPING TUTOR ==========");

  while (true) {
    console.log("\n1. Start typing test");
    console.log("2. View statistics / history");
    console.log("3. Exit");

    const choice = (await rl.question("\nChoose an option: ")).trim();

    if (choice === "1") {
      await startTypingTest();
    } else if (choice === "2") {
      await showHistory();
    } else if (choice === "3") {
      console.log("Goodbye!");
      break;
    } else {
      console.log("Invalid option. Choose 1, 2, or 3.");
    }
  }

  rl.close();
}

main().catch(error => {
  console.error("Application error:", error);
  rl.close();
  process.exitCode = 1;
});

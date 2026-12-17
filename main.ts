import * as fs from "node:fs";
import * as path from "node:path";

// Houseplant's One-Line Complaint: the text a houseplant sends after a
// week without water, cap 160 characters, one line.
//
// Drafting notes: guilt alone is the obvious angle, so I gave the
// plant brittle dignity instead - it has quietly done the paperwork.
// A will, a bequest of sunlight to the fern (the rival on the same
// windowsill), and one last theatrical leaf drop timed for dinner,
// when there are witnesses. The joke grows out of the week of neglect
// itself: seven days was enough time to settle its affairs.
const text =
  "Day seven without water: I have updated my will, the fern gets my sunlight, and you get one dramatic leaf drop at dinner.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) throw new Error(`text is ${chars} characters, cap is 160`);
  if (line.includes("\n")) throw new Error("text must be one line");
  for (const need of ["seven", "without water", "fern", "leaf drop"]) {
    if (!line.includes(need)) throw new Error(`text lost: ${need}`);
  }
  if (!/^[ -~]+$/.test(line)) throw new Error("text must be plain ASCII");
  if (!line.endsWith(".")) throw new Error("text should end with a period");
  if (line.split(" ").length > 26) throw new Error("text rambles past one message");
}

validate(text);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), text + "\n", "utf8");
console.log(text);
console.log(`(${[...text].length} characters)`);

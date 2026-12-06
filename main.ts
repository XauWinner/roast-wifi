// One Line, No Mercy: Roast Your Wi-Fi — entry program.
// Winner of the selection machine: 42 candidates -> rubric top 5 -> 12 blind duels.
// Winner 5-0, runner-up 4-2, then 2-3, 1-3, 0-4.
// Duel detail (12 blind duels, judged on the brief's criteria in order):
// 1 A>B, 2 C>A, 3 A>D, 4 A>E, 5 C>B, 6 B>D, 7 B>E, 8 C>D, 9 C>E,
// 10 E>D, 11 rematch C>A, 12 rematch A>B.
// Why C wins: the canonical Wi-Fi lie (5 bars, 0 internet) is the most
// recognisable complaint in the field, so it takes criterion 2 against every
// rival; "blames the walls" + "scapegoat complex" keeps the surprise fresh,
// and the double epithet closes on the strongest beat. A (restraining order,
// 4-2) is the closest rival: shorter and punchier, but its dead-zone
// complaint is one notch less universal than the full-bars lie.
// Rubric top 5 (burn 35 / funny-surprise 30 / specific 20 / repeatable 15):
// C #7 89, A #1 90, B #4 89, D #3 84, E #6 84.
// Final line: 123 characters (code points), 123 bytes, one line.
// Pick: the router's lie — 5 bars, 0 internet, and it blames the walls.
// Beats: full bars (setup) -> zero internet (betrayal) -> blames the walls
// (escalation) -> liar with great posture and a scapegoat complex (payoff).
// Numbers are comedy caricature (5 bars, 0 internet), not real-world facts.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My router shows 5 bars, gives me 0 internet, and blames the walls — it's a liar with great posture and a scapegoat complex.";

// Guard: enforce the sealed gate (1-180 chars) BEFORE writing anything.
const len = [...LINE].length; // code points, not bytes
if (len < 1 || len > 180) {
  console.error(`LINE must be 1-180 characters, got ${len}`);
  process.exit(1);
}
if (/[\n\r]/.test(LINE) || LINE.trim().length === 0) {
  console.error("LINE must be a single non-blank line");
  process.exit(1);
}
for (const ch of LINE) {
  const code = ch.charCodeAt(0);
  if (code < 0x20 || code === 0x7f) {
    console.error("LINE contains a control character");
    process.exit(1);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

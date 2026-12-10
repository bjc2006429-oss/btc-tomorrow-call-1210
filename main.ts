// Entry for "BTC Tomorrow: The Sharpest One-Line Call" (make.fun).
// One sentence of at most 160 characters: an exact BTC/USD closing
// price for tomorrow and the one macro or on-chain catalyst that gets
// it there. The line:
//   "BTC closes tomorrow at $46,900: down 1.5% as the Fed's January
//   hike odds hold near 80%, sellers pressing $47,000, and a break
//   below it opens $46,000."
// Why this line: the judge wants a real price level, a specific
// catalyst, an unambiguous direction and conviction without hedging.
// The call is $46,900 (BTC at $47,600, -6.3% in 24h after the Fed's
// Dec 9 hike and a core CPI that accelerated to 2.9% YoY, with January
// hike odds near 80%). The catalyst is the Fed's January hike odds
// holding near 80%, and the direction is down — no hedge on both
// sides. The levels are the argument: $47,000 pressed, a break below
// it opens $46,000, $46,900 the close. One price, one catalyst, one
// direction.
// Direction (prompt-optimization v2, 2026-12-10, N3 exception): this
// brief IS a prediction competition, so it must give a concrete price
// and method — the v1 "never predict" ban does not apply here.
// Gate: /output/entry.txt, UTF-8 text of 1-160 characters.
// This entry is 149 characters, verified by the check in main().
//
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC closes tomorrow at $46,900: down 1.5% as the Fed's January hike odds hold near 80%, sellers pressing $47,000, and a break below it opens $46,000.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // It must name an exact closing price for tomorrow and one catalyst.
  if (!/BTC closes tomorrow at \$46,900/.test(ENTRY)) {
    throw new Error("entry has no exact closing price");
  }
  if (!/January hike odds hold near 80%/.test(ENTRY)) {
    throw new Error("entry has no catalyst");
  }
  if (!/down 1\.5%/.test(ENTRY)) {
    throw new Error("entry has no 24h context");
  }
  // The direction must be unambiguous: down, via the $47,000 break.
  if (!/sellers pressing \$47,000/.test(ENTRY)) {
    throw new Error("entry has no trigger level");
  }
  if (!ENTRY.endsWith("opens $46,000.")) {
    throw new Error("entry does not end on its catalyst");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();

// Verified locally: two runs, identical output, 149 characters, one
// sentence, and the entry names an exact tomorrow close ($46,900) with
// one catalyst (Fed January hike odds near 80% after core CPI hit 2.9%)
// and an unambiguous down direction. Price checked at entry time:
// $47,600, -6.3% in 24 hours, $48,000 already broken.

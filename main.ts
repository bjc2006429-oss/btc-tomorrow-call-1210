// btc-tomorrow-call-1210 — a single-sentence BTC call for make.fun.
//
// The brief asks for one exact closing price for tomorrow, one catalyst,
// and one clear direction. The call below says BTC closes at $46,900,
// down 1.5%. The catalyst is the Fed's January hike odds sitting near
// 80% after the December 9 hike and core CPI speeding up to 2.9% year
// on year. The trigger is $47,000: sellers are leaning on it, and a
// break underneath opens $46,000. No hedge, no second scenario — the
// number is the whole argument.
//
// At the time the line was written, BTC was $47,600, down 6.3% over the
// previous 24 hours. The line itself is 149 characters, inside the
// competition's 160-character limit. The program below checks that
// length, makes sure the line is a single line, and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// It uses only the Node 22 standard library, makes no network calls,
// and produces the same output on every run.
import fs from "node:fs";
import path from "node:path";

const CALL =
  "BTC closes tomorrow at $46,900: down 1.5% as the Fed's January hike odds hold near 80%, sellers pressing $47,000, and a break below it opens $46,000.";

const LIMIT = 160;

function run(): void {
  const length = [...CALL].length;
  if (length < 1 || length > LIMIT) {
    throw new Error(`call is ${length} characters, outside the 1-${LIMIT} range`);
  }
  if (CALL.includes("\n") || CALL.includes("\r")) {
    throw new Error("call must be one line");
  }
  if (!CALL.startsWith("BTC closes tomorrow at $46,900")) {
    throw new Error("call must name the exact closing price");
  }
  if (!CALL.includes("January hike odds hold near 80%")) {
    throw new Error("call must name its catalyst");
  }
  if (!CALL.endsWith("opens $46,000.")) {
    throw new Error("call must end on the level a break opens");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), CALL, "utf8");
  console.log(`${CALL} (${length} chars)`);
}

run();

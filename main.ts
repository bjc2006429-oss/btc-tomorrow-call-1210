// btc-tomorrow-call-1210: a single sentence carrying the whole call.
//
// It states tomorrow's BTC close as a fact and ties it to the one
// reason that drives it: January hike odds near four in five after
// the December 9 hike, with core CPI quickening to 2.9%. The call
// is down, and it marks the line in the sand: sellers pressing
// forty-seven thousand, and a break under it opens forty-six
// thousand. One price, one catalyst, one direction.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC closes tomorrow at $46,900: down 1.5% as the Fed's January hike odds hold near 80%, sellers pressing $47,000, and a break below it opens $46,000.";

const TOP = 160;

function lengthOf(value: string): number {
  return [...value].length;
}

function guard(value: string): void {
  const size = lengthOf(value);
  if (size < 1 || size > TOP) {
    throw new Error(`the call is ${size} characters long, but the gate allows 1-${TOP}`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("the call must stay on one line");
  }
  if (!value.startsWith("BTC closes tomorrow at $46,900")) {
    throw new Error("the call must state the exact closing price");
  }
  if (!value.includes("January hike odds hold near 80%")) {
    throw new Error("the call must name its catalyst");
  }
  if (!value.endsWith("opens $46,000.")) {
    throw new Error("the call must end on the level a break opens");
  }
}

function main(): void {
  guard(CALL);
  const size = lengthOf(CALL);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), CALL, "utf8");
  console.log(`${CALL} (${size} chars)`);
}

main();

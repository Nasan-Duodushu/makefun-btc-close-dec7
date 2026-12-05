// Bitcoin Closing Price on 7 December — one exact Bitcoin price in USD
// for the Binance BTC/USDT daily close on 7 December, plus one sentence
// of concrete reasoning. Anchored live: BTC $43,189 on 5 Dec 20:56 UTC,
// down 10.5% in 24h (CoinGecko; Binance geo-blocked from this VM).
// Stormed 5 candidates; the winner beats the modal round-number guess and
// the vague "bounce on thin books" line on a named level ($42,500 shelf)
// with a mechanism the price follows from: flush -> dip-buyers step in
// at the shelf -> short-covering lifts the close just above it.
import * as fs from "node:fs";

class BtcCloseCall {
  private readonly price = 42_640;
  private readonly shelf = 42_500;

  build(): string {
    return (
      `Bitcoin closes 7 December at $${this.price.toLocaleString("en-US")} ` +
      `— after a 10% flush, dip-buyers step in at the $${this.shelf.toLocaleString("en-US")} ` +
      `shelf and short-covering lifts the close just above it.`
    );
  }
}

const line = new BtcCloseCall().build();
const chars = [...line].length;

if (chars < 1 || chars > 240) {
  throw new Error(`line is ${chars} chars, must be 1-240`);
}
if (line.trim() !== line || line.includes("\n")) {
  throw new Error(`line must be one trimmed line`);
}
// Rubric self-checks: exactly one exact price + one sentence of reasoning,
// no range, no second guess, no hedging words.
if (!/Bitcoin closes 7 December at \$42,640/.test(line)) {
  throw new Error("line must carry exactly one exact price for 7 December");
}
if (!/\$42,500 shelf/.test(line)) {
  throw new Error("line must name the level behind the number");
}
if (!/short-covering/i.test(line)) {
  throw new Error("line must name the mechanism");
}
if (/roughly|around|about \$|or higher|or lower|range/i.test(line)) {
  throw new Error("line must not hedge the price");
}
if ((line.match(/\./g) || []).length !== 1) {
  throw new Error("line must be price plus exactly one sentence");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);

// The Printer Apology — MakeFun bounty
// slug: u-eager-stork-81-9647-the-printer-apology-60229153
// Brief: one line (<=120 chars) — an apology letter from the office printer
// to the people who jam it, feed it cheap paper, and swear at it.
//
// Why the winner wins: it is written in the voice of a tired-but-polite
// printer. "pure spite" and "Please stop hitting me" are specific, relatable
// office moments, and the twist "- Your Printer" turns the line into a
// signed letter instead of a plain complaint.

import { mkdirSync, writeFileSync } from "node:fs";

const CONTENDERS: string[] = [
  "Sorry I jammed again. You keep feeding me cheap paper and yelling at me. I am a printer, not a miracle worker.",
  "I apologize for jamming. The paper you buy is the cheapest in the building, and I have had enough. I quit Fridays.",
  "Apologies for the jam. I run on bargain paper and pure spite at this point. Please stop hitting me. - Your Printer",
];

function validate(sentence: string): void {
  if (sentence.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("Entry must be a single line (no newline characters).");
  }
  if (sentence.length > 120) {
    throw new Error(`Entry is ${sentence.length} characters, over the 120-character limit.`);
  }
}

for (const contender of CONTENDERS) {
  validate(contender);
}

const winner = CONTENDERS[CONTENDERS.length - 1]; // strongest last, per shortlist order
console.log(winner);
console.log(`Characters: ${winner.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner + "\n");

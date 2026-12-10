import { mkdirSync, writeFileSync } from "node:fs";

// One Line for 2027: Bitcoin and AI.
// Mechanism: a failure-mode forecast, not a price target. The field's
// obvious lines are all "Bitcoin hits $X as AI agents trade it" — hype,
// no hedge, no interaction thought. This one stakes a specific,
// checkable claim about how the two actually collide: an AI agent that
// holds Bitcoin will lose some of it to a prompt-injection attack, and
// the loss will be big enough to make the news. The hedge is honest
// ("probably"), the threshold is concrete ($100,000), and the event is
// falsifiable by the end of 2027. "First such loss" is qualified by "big
// enough to make the news", so the claim is about a newsworthy-scale
// first, not about any theft of any size. Guard: one sentence, 148 chars
// (kit gate 1-200), about Bitcoin AND AI agents in 2027.

// Named parts of the prediction, so each piece of the claim is
// explicit and individually checkable.
const YEAR = 2027;
const ACTOR = "an AI agent";
const HEDGE = "probably";
const THRESHOLD = "$100,000";
const EVENT = "a prompt-injection attack";
const QUALIFIER =
  "the first such loss big enough to make the news";

// Build the single prediction line from its named parts.
function buildLine(): string {
  return (
    `In ${YEAR}, ${ACTOR} will ${HEDGE} lose at least ${THRESHOLD} ` +
    `of Bitcoin to ${EVENT} — ${QUALIFIER}.`
  );
}

const line = buildLine();

// Kit gate: fail loudly rather than write an invalid entry.
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Invalid entry line (${line.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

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
const line =
  "In 2027, an AI agent will probably lose at least $100,000 of Bitcoin to a prompt-injection attack — the first such loss big enough to make the news.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

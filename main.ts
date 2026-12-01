// One Line for the Friday Night Hotfix — v2: scored bank.
// The entry is one commit-message line. main.ts holds a bank of 10 ORIGINAL
// Friday-night-hotfix commit messages, scores each against the judge's brief
// in the brief's own order — (1) reads as a real single-line commit message
// for a hotfix pushed straight to production on a Friday night, (2) real
// punchline / twist / confession / deadpan panic, (3) instantly recognisable
// to developers who have shipped at the end of the week, (4) brief, never
// explaining its own gag, (5) voice of someone typing into the commit field
// at 11pm — weights 3/3/3/2/2, and writes only the winner to
// /output/entry.txt. Node 22, stdlib only, deterministic: no clock, no
// randomness, no network. Ties break to the shorter line, then the earlier.
import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const WEIGHTS = [3, 3, 3, 2, 2];

const BANK: Candidate[] = [
  // Winner: the mystery fix nobody understands, plus the Monday freeze.
  // Deadpan confession, green build, on-call weekend ahead — the whole
  // Friday-night dread in one breath, no word wasted.
  { text: "hotfix: prod is green again. I have no idea why. Do not touch anything until Monday.", scores: [10, 9, 10, 8, 10] },
  // Runner-up: the skipped review, confessed in the commit itself.
  { text: "hotfix: approved my own PR at 11:47pm. The reviewer was also me.", scores: [10, 8, 10, 9, 10] },
  { text: "hotfix: rolled back the rollback. Prod is stable. I am not.", scores: [10, 9, 8, 10, 9] },
  { text: "hotfix: deployed at 11pm on Friday. The rollback plan is prayer.", scores: [10, 8, 9, 9, 9] },
  { text: "hotfix: merged without review because the reviewer was asleep. So was I.", scores: [10, 8, 9, 8, 9] },
  { text: "hotfix: changed one line, broke three services, fixed all four by 2am.", scores: [10, 8, 8, 8, 8] },
  { text: "hotfix: fixed the bug we introduced fixing the bug. Third time this week.", scores: [9, 7, 8, 8, 8] },
  { text: "hotfix: the bug only happens on Fridays, so I fixed it on a Friday. In prod.", scores: [10, 6, 7, 7, 8] },
  { text: "hotfix: reverted the hotfix. The hotfix has been promoted to a feature.", scores: [9, 7, 6, 8, 7] },
  { text: "hotfix: it worked on my machine, so I shipped my machine.", scores: [8, 7, 7, 9, 7] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = BANK[0];
for (const c of BANK.slice(1)) {
  const t = total(c);
  const b = total(best);
  if (t > b || (t === b && (c.text.length < best.text.length || (c.text.length === best.text.length && BANK.indexOf(c) < BANK.indexOf(best))))) {
    best = c;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");


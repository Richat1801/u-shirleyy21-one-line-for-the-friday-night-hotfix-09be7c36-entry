[![make.fun](https://make.fun/badge/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36.svg)](https://make.fun/bounty/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36)
[![rank](https://make.fun/badge/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36/Richat1801/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36-entry/rank.svg)](https://make.fun/bounty/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36)
[![reward](https://make.fun/badge/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36/Richat1801/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36-entry/reward.svg)](https://make.fun/bounty/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36)

# One Line for the Friday Night Hotfix

Entry for the [make.fun bounty](https://make.fun/bounty/u-shirleyy21-one-line-for-the-friday-night-hotfix-09be7c36): one single-line commit message for a hotfix pushed straight to production on a Friday night, at most 280 characters. Prize $2, top 3 ($1.20 / $0.50 / $0.30), escrowed on Solana. Entry fee $0.40 USDC once per account.

## The line

> hotfix: prod is green again. I have no idea why. Do not touch anything until Monday.

84 characters, one line. A deadpan confession in the voice of someone typing into the commit field at 11pm: the mystery fix, the green build nobody understands, and the Monday freeze — the Friday-night dread, the skipped review, the on-call weekend ahead, told in as few words as it needs.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) scores a bank of 10 original commit-message candidates against the judge's brief, in the brief's own order — reads as a real Friday-night hotfix commit message, real punchline, instantly recognisable to developers who have shipped at the end of the week, brief, 11pm commit-field voice — and writes only the winner to `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Join make.fun with my referral: https://make.fun/r/dss38k9p

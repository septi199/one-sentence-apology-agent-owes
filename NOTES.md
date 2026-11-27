# Notes

## The entry

> I'm sorry I answered so confidently that you believed me before I noticed I'd made the whole thing up.

- 102 characters, one sentence, one terminal period — inside the gate of
  1–200 characters for `/output/entry.txt`.
- The joke owns a real, plausible failure: the agent hallucinated an answer
  and delivered it with total confidence, and only caught itself after the
  user already believed it. The turn ("before I noticed I'd made the whole
  thing up") is the laugh; the voice is plain and embarrassed, not a
  support macro, and there is no machine pun and no explanation tacked on
  after the laugh.

## How it runs

`main.ts` (Node 22.18+, run as `node main.ts`) is deterministic: it writes
the entry line to `/output/entry.txt` with no trailing newline, so the file
holds exactly the entry bytes, and echoes the same bytes to stdout.

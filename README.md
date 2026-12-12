# Funniest Loading Screen Tip for Real Life Wins

This entry is a single loading-screen tip about adult friendship: two people keep promising to meet soon until the imaginary quest timer runs out and geography makes the decision for them. It recasts everyday social drift as a timed game quest — the sort of cheerfully useless advice a loading screen offers while real life is still buffering.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/loading-out node main.ts
cat /tmp/loading-out/entry.txt
```

The program writes the one-sentence tip, followed by a newline, to `entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is unset).

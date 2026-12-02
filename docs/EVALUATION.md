# Prohori — Evaluation Protocol

> **Status:** protocol fixed before the build starts, so results cannot be tuned to it afterwards. The script and the numbers arrive during the build window (11–20 Dec). Judges will be able to rerun everything with one command.

## Questions we will answer

1. **Does the normaliser remove spelling drift?** Measure accuracy on messages whose spellings never appear in training, with and without the normaliser.
2. **Is the score honest?** Report results on a split with near-duplicates removed. Published benchmarks leak: 21.8% of released test messages have a near-duplicate in training (Islam, Sourov & Rahman, ICCIT 2026).
3. **Does the evidence engine catch what text alone misses?** Measure recall on link-based scams with the evidence engine switched on and off.

## Data

| Set | Source | Use |
|---|---|---|
| Base corpus | Public MIT-licensed Bengali/Banglish SMS spam corpus | Train / test |
| Respelled test set | Test messages respelled by team members following natural Banglish variation (no rules applied) | Spelling-drift test |
| Scam-link set | Team-written messages using look-alike domains | Evidence-engine test |

Near-duplicates are removed **before** splitting: two messages are treated as duplicates when they share the same normalised text, or their character 5-gram Jaccard similarity is ≥ 0.8.

## Ablations

| Run | Normaliser | Classifier | Evidence engine |
|---|---|---|---|
| A | – | ✓ | – |
| B | ✓ | ✓ | – |
| C | – | ✓ | ✓ |
| D (Prohori) | ✓ | ✓ | ✓ |

## Metrics

- Scam **recall** (missed scams cost money) and **precision** (false alarms erode trust), with macro-F1.
- **Drift gap:** accuracy on the original test set minus accuracy on the respelled test set. Lower is better.
- Out-of-vocabulary rate of test tokens, before and after normalisation.
- Latency per scan on one CPU core (median and p95).

## Reproducing

```bash
python eval/run_eval.py --seed 42      # available from the build window onward
```

The script prints one table with runs A–D and writes `eval/results.json`. The results table goes here when it exists.

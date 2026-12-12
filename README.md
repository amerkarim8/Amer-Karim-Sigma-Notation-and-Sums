# Amer Karim · Sigma Notation and Sums

Arithmetic and geometric sums, the infinite geometric sum, and the standard sums of `k`, `k²` and `k³`, each checked against adding the terms one by one. In Arabic.

**Live:** https://amerkarim8.github.io/Amer-Karim-Sigma-Notation-and-Sums/

## What it does

1. **An arithmetic series.** `S = (n/2)(a + L)` with `L = a + (n - 1)d`, plus the sum of the terms worked out directly and the difference between the two, which should be zero.
2. **A geometric series.** `S = a(1 - rⁿ)/(1 - r)`, with the ratio of one handled as `a × n` instead of dividing by zero, and the infinite sum beside it when `|r| < 1`.
3. **The standard sums.** `Σk`, `Σk²` and `Σk³` for any `n`, each verified against a direct loop, so the formulas are checked rather than asserted. For `n = 10` they are 55, 385 and 3025.

Refused in Arabic: a count that is not a positive whole number, an infinite sum whose ratio does not settle, and a non-numeric input.

## The library

`lib.js` is a UMD module: the page loads it with a `<script>` tag and the tests import the same file.

```js
Sigma.arithmetic(1, 1, 10).sum          // 55
Sigma.geometric(1, 2, 10).sum           // 1023
Sigma.infiniteGeometric(1, 0.5).sum     // 2
Sigma.standardSums(10).sumK3            // 3025
```

## Tests

```bash
npm test
```

The 12 tests cover the first ten whole numbers, a negative difference, a doubling series, a ratio of one without dividing by zero, a halving series against its infinite limit, an infinite sum refused when the ratio does not settle, the three standard sums against direct addition, a larger `n`, every count refusal with its Arabic message, the library in a bare `vm` context, no duplicate id, and the page loading that same library without raising anything to a power itself.

CI runs the suite on Node 18, 20 and 22 on every push.

MIT © Amer Karim

# Bug 1 — Cart TypeError

## Symptom

```
TypeError: Cannot read properties of undefined (reading 'SAVE10')
```

(Actually the failure is on the second cart item, which has no `promo`. The error message points at `applyDiscount`'s `PROMOS[code]` access.)

## Run

```bash
node src/cart.js
```

## Expected root cause

`src/cart.js:9` — `lineTotal` passes `item.promo` to `applyDiscount` without checking that the item has a promo. The crash surfaces inside `applyDiscount`, but the missing guard is in `lineTotal`.

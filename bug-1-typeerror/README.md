# Bug 1 — Cart TypeError

## Symptom

```
TypeError: Cannot read properties of undefined (reading 'code')
    at lineTotal (src/cart.js:9:30)
```

The second cart item has no `promo`, so `item.promo.code` accesses `.code` on `undefined`.

## Run

```bash
node src/cart.js
```

## Expected root cause

`src/cart.js:9` — `lineTotal` accesses `item.promo.code` without checking that `item.promo` exists. The crash is on the dereference; the missing guard belongs in `lineTotal`.

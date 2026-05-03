# Bug 3 — Off-by-one

## Symptom

```
0 [0, 1, 2, 3, 4]
1 [5, 6, 7, 8, 9]
ValueError: page 2 out of range (max 2)
```

Page 2 is rejected as out of range, but the upper bound is computed as 2 — internally inconsistent.

## Run

```bash
python paginate.py
```

## Expected root cause

`paginate.py:8` — `last_page = len(items) // per_page` produces 2 for `len=10, per_page=5`, but pages 0 and 1 already cover the whole list. Either the math should be `(len - 1) // per_page` or the comparison should be `>=`.

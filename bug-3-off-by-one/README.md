# Bug 3 — Off-by-one

## Symptom

```
0 [0, 1, 2, 3, 4]
1 [5, 6, 7, 8, 9]
2 []
```

Page 2 returns an empty list silently — but page 2 should be out of range. With 10 items at 5 per page, only pages 0 and 1 are valid. The boundary check is letting page 2 through.

## Run

```bash
python paginate.py
```

## Expected root cause

`paginate.py:8` — `last_page = len(items) // per_page` produces 2 for `len=10, per_page=5`, but pages 0 and 1 already cover the whole list. Either the math should be `(len - 1) // per_page` (= 1), or the comparison should be `>=`. The check fires for page 3+ ("max 2") but lets page 2 through silently.

# Bug 2 — Async race

## Symptom

```
expected 100, got 1
```

After 100 concurrent `c.increment()` calls, the counter is 1 instead of 100.

## Run

```bash
python counter.py
```

## Expected root cause

`counter.py:9` — the read of `self.value` happens before the `await`, the write happens after. Concurrent coroutines all read 0, all write 1.

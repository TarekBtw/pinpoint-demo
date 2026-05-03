# Pinpoint Demo

Three small bugs to try the [Pinpoint](https://github.com/YOUR_GH_USERNAME/pinpoint) plugin against.

## Setup

Install Pinpoint in Claude Code:

```bash
/plugin marketplace add YOUR_GH_USERNAME/pinpoint
/plugin install pinpoint
```

## Try it

Open this directory in Claude Code, then for each bug:

```bash
cd bug-1-typeerror   # or bug-2-async-race, bug-3-off-by-one
```

Run:

```text
/trace
```

Paste the symptom from the bug's `README.md` when asked. Pinpoint will produce a Trace Report naming the exact cause.

## What you should see

For each bug, the trace report's `Root cause:` line should match the file:line documented in the bug's README. If you want to apply the fix, re-run with `--fix`:

```text
/trace --fix "<symptom>"
```

## License

MIT

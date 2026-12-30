# Ledger

`.claude/ledger.jsonl` is a work queue of problems found while surveying, one JSON object per line, most costly first. It stays off the page, which describes the project rather than its faults.

```text
{"id":"cart-limit-twice","problem":"The cart size limit is set in both the form and the API","cost":"Raising it in the form alone makes every larger order fail at checkout","where":["src/cart/form.ts:23","src/api/orders.ts:71"],"fix":"Export one constant and import it in both","size":"quick","commit":"a1b2c3d"}
```

`size` is `quick` (an afternoon or less) or `session`. `commit` is where the problem was last confirmed.

## Adding

An entry earns its line by a **cost** you have confirmed by running or tracing the code: what breaks, for whom, or what every change there pays. Check the entries already there while you survey: delete the ones that no longer hold, and update `commit` on the ones that do.

## Working

Take the entry the user names, or the top one that is not declined. Confirm it still holds, since the code has moved since `commit`, then:

- **Gone**: delete the line
- **`quick`**: fix it, then delete the line
- **`session`**: propose the fix and wait for the user's go-ahead
- **Not worth fixing**: say why and ask. If the user agrees, add `"declined": "<why>"` and keep the line, so the next survey does not find it again

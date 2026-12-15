## All or nothing

A **transaction** groups statements so they either all succeed or all fail. The classic example is a transfer between accounts:

```sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
```

If anything fails between `BEGIN` and `COMMIT`, run `ROLLBACK` (or the database does it for you on disconnect) and neither update is applied.

## ACID

Relational databases guarantee four properties for transactions:

- **Atomicity**: all or nothing.
- **Consistency**: constraints hold before and after.
- **Isolation**: concurrent transactions do not see each other's half-finished work.
- **Durability**: once committed, data survives crashes.

## Concurrency problems

When many requests run at once, subtle bugs appear. Two users buy the last ticket at the same moment:

```text
Request A: SELECT stock -> 1
Request B: SELECT stock -> 1
Request A: UPDATE stock = 0, create order
Request B: UPDATE stock = 0, create order   -- oversold!
```

Fixes, from simplest:

1. **Atomic updates with a condition**: `UPDATE products SET stock = stock - 1 WHERE id = 7 AND stock > 0;` then check how many rows changed.
2. **Row locks**: `SELECT ... FOR UPDATE` inside a transaction makes other transactions wait.
3. **Constraints**: `CHECK (stock >= 0)` makes the database reject the bad write.
4. **Stricter isolation levels** (`SERIALIZABLE`), with retry logic.

## Isolation levels

| Level                               | Prevents                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| Read committed (PostgreSQL default) | Reading uncommitted data                                                                   |
| Repeatable read                     | Rows changing under you within a transaction                                               |
| Serializable                        | All anomalies; transactions behave as if run one at a time, but may fail and need retrying |

## Keep transactions short

Long transactions hold locks and block other work. Never wait for user input, or call a slow external API (including an LLM), inside a database transaction.

## Exercises

1. Simulate the ticket race with two `psql` sessions and fix it with a conditional `UPDATE`.
2. Write a transaction that enrolls a student in a course and creates their first progress record, and make it roll back if either fails.
3. Explain why calling a payment API inside a transaction is risky, and propose a safer order of operations.

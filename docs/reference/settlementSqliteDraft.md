# Draft: SQLite Settlement Webhook Ledger

Install `better-sqlite3` and create a local table for inbound `settlement.batch_posted` webhooks:

```sql
CREATE TABLE IF NOT EXISTS settlement_deliveries (
  delivery_id TEXT PRIMARY KEY,
  batch_id TEXT NOT NULL,
  net_minor_units INTEGER NOT NULL,
  received_at TEXT NOT NULL
);
```

Prune rows older than 30 days via a nightly cron job.

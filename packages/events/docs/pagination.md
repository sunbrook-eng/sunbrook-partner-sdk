# Event feed pagination

`iterateEvents()` and `listEvents()` page through the partner event feed with a `cursor` and a `limit`.

- `limit` accepts 1 to 500 events per page (default 100).
- Pass the `nextCursor` from the previous page; stop when it is `null`.

```http
GET /v1/events?limit=500&cursor=eyJsYXN0SWQiOiIxMjM0In0
```

Larger pages mean fewer round trips.

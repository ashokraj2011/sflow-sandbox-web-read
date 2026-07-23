# items reader

Read-only React client. Polls `GET /api/items` every 2 seconds and renders the list.

```bash
npm install
npm run dev      # http://localhost:5173
```

Requires the `api` repository to be running on port 4000; `/api` is proxied there
by [vite.config.js](vite.config.js).

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Updating Projects Without Cache Issues

The app now loads `projects.json` with cache-safe behavior:

- `projects.json` and `index.html` are served with `no-cache` headers.
- Fingerprinted files in `dist/assets` are served with long cache (`immutable`) for performance.

Optional version bump for instant cache busting across CDNs/proxies:

1. Set an env var before build/deploy:
   `VITE_PROJECTS_VERSION=[date]`
2. Build and deploy normally.

When this variable changes, the app requests:
`/projects.json?v=<version>`
which forces clients to fetch the latest projects payload.

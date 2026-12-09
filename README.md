# noodling

This project is a hands-on learning project for exploring Node.js and native web APIs by building a zero-dependency HTTP static file server.

## Overview

- **Request Handler (`createServer`)**: Accepts `GET` and `HEAD` requests (rejecting other methods with `405 Not Allowed`), verifies file metadata via `node:fs/promises`, and streams responses using `fs.createReadStream` with automatic cleanup when clients disconnect.
- **MIME Type Resolver (`set_mime`)**: Uses `node:path` to map common extensions (`.html`, `.css`, `.js`, `.png`, `.jpg`, `.txt`) to their `Content-Type` headers, falling back to `application/octet-stream`.
- **Routing & Traversal Guard**: Maps `/` to `public/about.html` and verifies resolved paths against `path_public` using `node:url` to block directory traversal (`403 Forbidden`).
- **Configuration**: Loads optional environment variables from `.env` via `process.loadEnvFile` (ignoring missing files) to configure `HOST` and `PORT`.
- **Error Handling**: Returns structured responses for malformed URLs (`400`), traversal attempts (`403`), missing files or directories (`404`), disallowed methods (`405`), and unexpected server or stream errors (`500`).

## Quick Start

```bash
# Run the server
node src/index.js

# Fetch the default page (serves public/about.html)
curl -i http://127.0.0.1:3000/

# Verify method restriction (returns 405 Not Allowed)
curl -i -X POST http://127.0.0.1:3000/
```

I also made a minimal fastify version, run it with:
```bash
# Install deps
npm install

# Run the server
node src/indexfast.js
```

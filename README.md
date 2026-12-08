# noodling

This project is a hands-on learning project for exploring Node.js and native web APIs by building a zero-dependency HTTP static file server.

## Overview

- **Request Handler (`createServer`)**: Serves static files asynchronously with `node:fs/promises` over `GET` and `HEAD`, rejecting other methods with `405 Not Allowed`.
- **MIME Type Resolver (`set_mime`)**: Maps common file extensions (`.html`, `.css`, `.js`, `.png`, `.jpg`, `.txt`) to their `Content-Type` headers, falling back to `application/octet-stream`.
- **Routing & Traversal Guard**: Maps `/` to `public/about.html` and verifies resolved paths against `path_public` using `node:url` to block directory traversal (`403 Forbidden`).
- **Error Handling**: Returns structured responses for malformed URLs (`400`), missing files or directories (`404`), and unexpected failures (`500`).

## Quick Start

```bash
node src/server.js

# Fetch the default page (serves public/about.html)
curl -i http://127.0.0.1:3000/

# Verify method restriction (returns 405 Not Allowed)
curl -i -X POST http://127.0.0.1:3000/
```

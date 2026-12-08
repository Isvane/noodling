import { createServer } from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const hostname = "127.0.0.1";
const port = 3000;
const public_folder = new URL("../public/", import.meta.url);
const path_public = fileURLToPath(public_folder);

const mime = new Map([
  [".txt", "text/plain"],
  [".html", "text/html"],
  [".jpg", "image/jpeg"],
  [".png", "image/png"],
  [".css", "text/css"],
  [".js", "text/javascript"],
]);

function set_mime(fileUrl, res) {
  const ext = path.extname(fileUrl.pathname);
  const contentType = mime.get(ext) ?? "application/octet-stream";

  res.statusCode = 200;
  res.setHeader("Content-Type", contentType);
}

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.statusCode = 405;
    res.setHeader("Allow", "GET, HEAD");
    res.setHeader("Content-Type", "text/plain")
    res.end("Not Allowed");
    return;
  }

  let url_path;
  let path_url;

  try {
    const { pathname } = new URL(req.url, "https://localhost");
    const relative_path = pathname === "/" ? "about.html" : pathname.slice(1);

    url_path = new URL(relative_path, public_folder);
    path_url = fileURLToPath(url_path);
  } catch {
    res.statusCode = 400;
    res.setHeader("Content-Type", "text/plain");
    res.end("Bad Request");
    return;
  }

  if (!path_url.startsWith(path_public)) {
    res.statusCode = 403;
    res.setHeader("Content-Type", "text/plain");
    res.end("Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(path_url);
    set_mime(url_path, res);
    res.end(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html");
      res.end("<h1> 404 Not Found </h1>");
      console.log(`/${req.url} not found`);
    } else if (err.code === "EISDIR") {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html");
      res.end("<h1> 404 Not Found </h1>");
      console.log(`/${req.url} not found EISDIR`);
    } else {
      res.statusCode = 500;
      res.setHeader("Content-Type", "text/plain");
      res.end("Error");
      console.log("Internal server error");
    }
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

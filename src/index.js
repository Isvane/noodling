import { createServer } from "node:http";
import fs from "node:fs";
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

const server = createServer((req, res) => {
  let url = req.url;
  if (url === "/") {
    url = "about.html";
  } else {
    url = url.slice(1);
  }

  const url_path = new URL(url, public_folder);

  const path_url = fileURLToPath(url_path);

  if (!path_url.startsWith(path_public)) {
    res.statusCode = 403;
    res.setHeader("Content-Type", "text/plain");
    res.end("Forbidden");
    return;
  }

  fs.readFile(path_url, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html");
        res.end("<h1> 404 Not Found </h1>");
        return;
      } else {
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Error");
        return;
      }
    }

    set_mime(url_path, res);
    res.end(data);
  })
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

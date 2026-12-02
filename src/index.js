import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";

const hostname = "127.0.0.1";
const port = 3000;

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
  const url = req.url;

  if (url === "/about") {
    const url_path = new URL("../public/about.html", import.meta.url);
    fs.readFile(url_path, "utf-8", (err, data) => {
      if (err) {
        console.error(err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Error");
        return;
      }

      set_mime(url_path, res);
      res.end(data);
    });
    return;
  }

  if (url === "/about.jpg") {
    const url_path = new URL("../public/about.jpg", import.meta.url);
    fs.readFile(url_path, (err, data) => {
      if (err) {
        console.error(err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Error");
        return;
      }

      set_mime(url_path, res);
      res.end(data);
    });
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.end("<h1> Hello, World </h1>");
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

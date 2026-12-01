import { createServer } from "node:http";
import fs from "node:fs";

const hostname = "127.0.0.1";
const port = 3000;

const server = createServer((req, res) => {
  const url = req.url;

  if (url === "/about") {
    const path = new URL("../public/about.html", import.meta.url);
    fs.readFile(path, "utf-8", (err, data) => {
      if (err) {
        console.error(err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Error");
        return;
      }

      console.log(data);
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      res.end(data);
    });
    return;
  }

  if (url === "/about.jpg") {
    const path = new URL("../public/about.jpg", import.meta.url);
    fs.readFile(path, (err, data) => {
      if (err) {
        console.error(err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Error");
        return;
      }

      console.log(data);
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/image");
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

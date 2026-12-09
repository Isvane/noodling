import Fastify from "fastify";
import path from "node:path";

const fastify = Fastify({
  logger: true
})

try {
  process.loadEnvFile(new URL("../.env", import.meta.url));
} catch (err) {
  if (err.code !== "ENOENT") throw err;
}

const hostname = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT) || 3000;
const public_folder = new URL("../public/", import.meta.url);

fastify.addHook("onRequest", (req, reply, done) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    reply
      .code(405).header("Allow", "GET, HEAD").type("text/plain").send("Not Allowed");
    return;
  }
  done();
})

fastify.register(import('@fastify/static'), {
  root: public_folder,
})

fastify.get('/', async (req, reply) => {
  return reply.sendFile('about.html')
})

fastify.setNotFoundHandler((req, reply) => {
  reply.code(404).type("text/html").send("<h1> Not Found </h1>");
})

fastify.listen({ port: port, host: hostname }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})

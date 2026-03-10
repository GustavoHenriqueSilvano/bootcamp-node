import fastify from "fastify";
import "dotenv/config";

const app = fastify({
  logger: true,
});

app.get("/", async function handler() {
  return { hello: "world" };
});

try {
  await app.listen({ port: Number(process.env.PORT) ?? 8081 });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}

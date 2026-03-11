import fastify from "fastify";
import "dotenv/config";
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { z } from "zod/v4";

const app = fastify({
  logger: true,
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

// app.get("/", async function handler() {
//   return { hello: "world" };
// });

app.withTypeProvider<ZodTypeProvider>().route({
  method: "GET",
  url: "/",
  schema: {
    description: "Relou",
    tags: ["tagRelou"],
    response: {
      200: z.object({ message: z.string() }),
    },
  },
  handler: () => {
    return {
      message: "rellou mundo",
    };
  },
});

try {
  await app.listen({ port: Number(process.env.PORT) ?? 8081 });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}

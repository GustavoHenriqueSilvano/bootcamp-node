import fastify from "fastify";
import "dotenv/config";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { z } from "zod/v4";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";

const app = fastify({
  logger: true,
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "BootCamp treino",
      description: "API para treino",
      version: "1.0.0",
    },
    servers: [
      {
        description: "localhost",
        url: "https://localhost:3000",
      },
    ],
  },
  transform: jsonSchemaTransform,
});

await app.register(fastifySwaggerUi, {
  routePrefix: "/docs",
});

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

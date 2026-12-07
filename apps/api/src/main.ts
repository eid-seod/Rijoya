import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { FastifyAdapter, NestFastifyApplication } from "@nestjs/platform-fastify";
import { AppModule } from "./app.module.js";

const port = Number(process.env.PORT ?? 3000);

const app = await NestFactory.create<NestFastifyApplication>(
  AppModule,
  new FastifyAdapter(),
);

await app.listen({ host: "0.0.0.0", port });
console.log(`Rijoya API listening on http://localhost:${port}`);

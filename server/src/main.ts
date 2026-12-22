import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import cookieParser from "cookie-parser";
import { existsSync } from "fs";
import { join, extname } from "path";
import type { Request, Response, NextFunction } from "express";

import { AppModule } from "./app.module";
import { ENV } from "./config/env.config";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
  );

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors({
    origin: ENV.CORS_ORIGIN,
    credentials: true,
  });

  // Serve compiled Angular frontend in production
  if (ENV.isProduction()) {
    const frontendPath = join(
      process.cwd(),
      "..",
      "client",
      "dist",
      "client",
      "browser",
    );

    const indexPath = join(frontendPath, "index.html");

    if (!existsSync(indexPath)) {
      throw new Error("Angular production build not found");
    }

    app.useStaticAssets(frontendPath);

    // Support Angular client-side routing
    app.use(
      (req: Request, res: Response, next: NextFunction) => {
        const isBackendRoute =
          /^\/(api|socket\.io|paragraphs)(\/|$)/.test(req.path);

        if (
          req.method === "GET" &&
          !isBackendRoute &&
          !extname(req.path) &&
          req.accepts("html")
        ) {
          return res.sendFile(indexPath);
        }

        next();
      },
    );
  }

  await app.listen(ENV.PORT, "0.0.0.0");
}

void bootstrap();
let cachedHandler = null;

async function getHandler() {
  if (cachedHandler) return cachedHandler;

  const [{ ValidationPipe }, { NestFactory }, { AppModule }] = await Promise.all([
    import('@nestjs/common'),
    import('@nestjs/core'),
    import('../dist/app.module.js'),
  ]);

  const app = await NestFactory.create(AppModule);

  const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
    : true;

  app.enableCors({
    origin: corsOrigins,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.init();
  cachedHandler = app.getHttpAdapter().getInstance();
  return cachedHandler;
}

module.exports = async function handler(req, res) {
  const expressHandler = await getHandler();
  return expressHandler(req, res);
};

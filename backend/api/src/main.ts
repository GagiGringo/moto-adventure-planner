import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Moto Adventure Planner API')
    .setDescription('API for motorcycle route planning')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

    SwaggerModule.setup('swagger', app, document);

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
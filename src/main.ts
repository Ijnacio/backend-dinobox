import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // CONFIGURACIÓN SWAGGER ACTUALIZADA
  const config = new DocumentBuilder()
    .setTitle('API Dinobox') // <--- Cambia el nombre aquí
    .setDescription('Documentación de la API de Encomiendas')
    .setVersion('1.0.0')
    .addBearerAuth() // <--- ¡AGREGA ESTO! Habilita el botón para el Token
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

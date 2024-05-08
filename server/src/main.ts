import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const config = new DocumentBuilder()
    .setTitle('Clink Swagger')
    .setDescription('Call Service APIs')
    .setVersion('1.0')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
    })
    .build();
  const document = SwaggerModule.createDocument(app, config);

  document.security = [{ bearerAuth: [] }];

  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  return app;
}
bootstrap();

// TODO: Get vite working for backend service
/*
[Nest] 48536  - 04/14/2024, 3:22:44 PM   ERROR [ExceptionsHandler] Cannot read properties of undefined (reading 'getHello')
TypeError: Cannot read properties of undefined (reading 'getHello')
    at AppController.getHello (/Users/drblock/development/clink/server/src/app.controller.ts:21:28)
    at /Users/drblock/development/clink/server/node_modules/@nestjs/core/router/router-execution-context.js:38:29
    at InterceptorsConsumer.intercept (/Users/drblock/development/clink/server/node_modules/@nestjs/core/interceptors/interceptors-consumer.js:12:20)
    at /Users/drblock/development/clink/server/node_modules/@nestjs/core/router/router-execution-context.js:46:60
    at /Users/drblock/development/clink/server/node_modules/@nestjs/core/router/router-proxy.js:9:23
    at Layer.handle [as handle_request] (/Users/drblock/development/clink/server/node_modules/express/lib/router/layer.js:95:5)
    at next (/Users/drblock/development/clink/server/node_modules/express/lib/router/route.js:149:13)
    at Route.dispatch (/Users/drblock/development/clink/server/node_modules/express/lib/router/route.js:119:3)
    at Layer.handle [as handle_request] (/Users/drblock/development/clink/server/node_modules/express/lib/router/layer.js:95:5)
    at /Users/drblock/development/clink/server/node_modules/express/lib/router/index.js:284:15
*/
//export const viteNodeApp = bootstrap();

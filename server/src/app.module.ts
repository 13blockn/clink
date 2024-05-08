import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MenuModule } from './db/menu.module';
import { MongooseModule } from '@nestjs/mongoose';
import { DevModule } from './dev/dev.module';
import { UserModule } from './profile/user.module';
import { auth } from 'express-openid-connect';
import { AuthMiddleware } from './auth/auth.middleware';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    DevModule,
    MenuModule,
    UserModule,
    AuthModule,
    ConfigModule.forRoot(), // Load environment variables from .env file
    MongooseModule.forRoot(process.env.CONNECTION_STRING, {
      dbName: 'clink',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('user/profile'); // Apply middleware to specific route
  }
  // This was some older auth solution, I don't think it's relevant now that I'm doing frontend auth
  // configure(consumer: MiddlewareConsumer) {
  //   const config = {
  //     authRequired: false,
  //     auth0Logout: true,
  //     secret: process.env.AUTH_SECRET,
  //     baseURL: process.env.BASE_SERVICE_URL,
  //     clientID: process.env.AUTH_CLIENT_ID,
  //     issuerBaseURL: process.env.AUTH_ISSUER_BASE_URL,
  //   };
  //   consumer
  //     .apply(auth(config))
  //     .forRoutes({ path: '*', method: RequestMethod.ALL });
  // }
}

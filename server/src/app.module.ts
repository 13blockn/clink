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
import { AuthService } from './auth/auth.service';

@Module({
  imports: [
    DevModule,
    MenuModule,
    UserModule,
    ConfigModule.forRoot(), // Load environment variables from .env file
    MongooseModule.forRoot(process.env.CONNECTION_STRING, {
      dbName: 'clink',
    }),
    AuthService
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    const config = {
      authRequired: false,
      auth0Logout: true,
      secret: process.env.AUTH_SECRET,
      baseURL: process.env.BASE_SERVICE_URL,
      clientID: process.env.AUTH_CLIENT_ID,
      issuerBaseURL: process.env.AUTH_ISSUER_BASE_URL,
    };
    consumer
      .apply(auth(config))
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}

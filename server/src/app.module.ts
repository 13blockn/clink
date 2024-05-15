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
import { AuthMiddleware } from './auth/auth.middleware';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    DevModule,
    MenuModule,
    UserModule,
    AuthModule,
    ConfigModule.forRoot(), // Load environment variables from .env file
    MongooseModule.forRoot(
      `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_APP_NAME}.kswlgwz.mongodb.net/?retryWrites=true&w=majority&appName=menu-data-experiment`,
      {
        dbName: 'clink',
      },
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Excludes does not work, will need to investigate further
    consumer
      .apply(AuthMiddleware)
      .exclude(
        { path: '/menus/cocktail*', method: RequestMethod.ALL },
        { path: '/restaurant*', method: RequestMethod.ALL },
      )
      .forRoutes('/user');
  }
}

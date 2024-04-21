import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MenuModule } from './db/menu.module';
import { MongooseModule } from '@nestjs/mongoose';
import { DevModule } from './dev/dev.module';

@Module({
  imports: [
    DevModule,
    MenuModule,
    ConfigModule.forRoot(), // Load environment variables from .env file
    MongooseModule.forRoot(process.env.CONNECTION_STRING, {
      dbName: 'clink',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

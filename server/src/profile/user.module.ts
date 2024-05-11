import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MenuModule } from 'src/db/menu.module';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/db/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    MenuModule,
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}

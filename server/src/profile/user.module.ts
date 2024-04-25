import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { AuthService } from 'src/auth/auth.service';
import { MenuModule } from 'src/db/menu.module';

@Module({
  imports: [MenuModule],
  controllers: [UserController],
  providers: [UserService, AuthService],
})
export class UserModule {}

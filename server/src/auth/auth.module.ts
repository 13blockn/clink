import { Module } from '@nestjs/common';
import { AuthMiddleware } from './auth.middleware';

@Module({
  imports: [AuthMiddleware],
  exports: [AuthMiddleware],
})
export class AuthModule {}

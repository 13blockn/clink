import { Module } from '@nestjs/common';
import { DevController } from './dev.controller';
import { DevService } from './dev.service';
import { SetLlmDto } from './models';

@Module({
  imports: [SetLlmDto],
  controllers: [DevController],
  providers: [DevService],
})
export class DevModule {}

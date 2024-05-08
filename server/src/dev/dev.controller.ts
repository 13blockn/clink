import { Body, Controller, Get, Patch } from '@nestjs/common';
import { DevService } from './dev.service';
import { SetLlmDto } from './models';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';

@ApiTags('dev')
@Controller('/dev')
@ApiBearerAuth() // TODO: Create admin role for these endpoints
export class DevController {
  constructor(private readonly devService: DevService) {}

  @Patch('/setLlm')
  @ApiBody({ type: SetLlmDto })
  setLlm(@Body('isEnabled') isEnabled: boolean) {
    console.log(`setting LLM flag to ${isEnabled}`);
    this.devService.setLlm(isEnabled);
  }

  @Get('/llm')
  getLlm(): string {
    return process.env.ENABLE_LLM;
  }
}

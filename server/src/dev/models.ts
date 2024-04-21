import { ApiProperty } from '@nestjs/swagger';

export class SetLlmDto {
  @ApiProperty({ type: Boolean })
  isEnabled: boolean;
}

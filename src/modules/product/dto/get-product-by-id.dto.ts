import { IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetProductByIdDto {
  @IsString()
  @IsUUID()
  @ApiProperty({ example: 'Product ID' })
  readonly id: string;
}

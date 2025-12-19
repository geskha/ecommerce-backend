import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, Max, Min } from 'class-validator';

enum ProductSort {
  recommended = 'recommended',
}

export class GetProductDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  @ApiProperty({ example: 10 })
  limit?: number;

  @IsOptional()
  @IsEnum(ProductSort)
  @ApiProperty({ example: 'recommended' })
  sort?: ProductSort;
}

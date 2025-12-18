import { IsEnum, IsNumber, IsOptional, Max, Min } from 'class-validator';

enum ProductSort {
  recommended = 'recommended',
}

export class GetProductDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number;

  @IsOptional()
  @IsEnum(ProductSort)
  sort?: ProductSort;
}

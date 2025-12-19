import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Product Name' })
  name: string;

  @ApiProperty({ example: 100 })
  price: number;

  @ApiProperty({ example: 10 })
  quantity: number;

  @ApiProperty({ example: 'Category ID' })
  categoryId: string;

  @ApiProperty({ example: 'Product Description' })
  description: string;
}

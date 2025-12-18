import { Transform, Type } from 'class-transformer';
import { CreateProductDto } from './create-product.dto';
import { Product } from '../entities/product.entity';

export class ProductResponse {
  id: string;

  name: string;

  imagePath: string;

  category: string;

  description: string;

  quantity: number;

  @Type(() => Number)
  @Transform(({ value }) => (value ? Number(value) : 0))
  price: number;
}

import { Transform } from 'class-transformer';
import { CreateProductDto } from './create-product.dto';
import { Product } from '../entities/product.entity';

export class ProductResponse {
  id: string;

  name: string;

  @Transform(({ value }) => Number(value))
  price: number;
}

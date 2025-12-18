import { Category } from 'src/modules/category/entities/category.entity';

export class Product {
  id: string;
  name: string;
  price: number;
  imagePath: string;
  quantity: number;
  category: Category;
  categoryId: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

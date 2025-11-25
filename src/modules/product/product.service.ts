import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/infra/database/prisma.service';
import { error } from 'node:console';
import { isEmpty } from 'class-validator';
import { ProductResponse } from './dto/product-response';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const { name, price } = createProductDto;

    try {
      const dataInsert = await this.prisma.product.create({
        data: {
          name,
          price,
        },
      });

      if (isEmpty(dataInsert)) throw error;

      return dataInsert;
    } catch (error) {
      console.log(error);
    }
  }

  async findAll(): Promise<ProductResponse[]> {
    const data = await this.prisma.product.findMany({
      select: {
        id: true,
        name: true,
        price: true,
      },
    });

    const dataReturn = data.map((val) => ({
      ...val,
      price: val.price ? Number(val.price) : 0,
    }));

    return plainToInstance(ProductResponse, dataReturn);
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}

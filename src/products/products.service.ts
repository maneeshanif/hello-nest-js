import { Injectable, NotFoundException } from '@nestjs/common';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductFilterDto } from './dto/product-filter.dto';
import { ProductCategory } from '../common/enums/product-category.enum';

@Injectable()
export class ProductsService {
  constructor(private db: InMemoryDatabaseService) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.db.createProduct({
      ...createProductDto,
      isActive: true,
    });
  }

  async findAll(filterDto?: ProductFilterDto): Promise<Product[]> {
    let products = await this.db.findAllProducts();

    if (filterDto) {
      if (filterDto.category) {
        products = products.filter((p) => p.category === filterDto.category);
      }

      if (filterDto.subCategory) {
        products = products.filter(
          (p) =>
            p.subCategory.toLowerCase() ===
            filterDto.subCategory!.toLowerCase(),
        );
      }

      if (filterDto.search) {
        const searchLower = filterDto.search.toLowerCase();
        products = products.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower),
        );
      }
    }

    return products.filter((p) => p.isActive);
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.db.findProductById(id);
    if (!product || !product.isActive) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async findByCategory(category: ProductCategory): Promise<Product[]> {
    return this.db.findProductsByCategory(category);
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const updated = await this.db.updateProduct(id, updateProductDto);
    if (!updated) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return updated;
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.db.deleteProduct(id);
    if (!deleted) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
  }

  async softRemove(id: number): Promise<Product> {
    await this.findOne(id);
    return this.update(id, { isActive: false });
  }
}

import { ProductCategory } from '../../common/enums/product-category.enum';

export class Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  subCategory: string;
  size: string[];
  color: string[];
  stock: number;
  imageUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

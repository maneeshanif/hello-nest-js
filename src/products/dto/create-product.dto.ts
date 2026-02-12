import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsNumber,
  IsArray,
  IsUrl,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { ProductCategory } from '../../common/enums/product-category.enum';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Product name is required' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Product description is required' })
  description: string;

  @IsNumber()
  price: number;

  @IsEnum(ProductCategory, {
    message: 'Invalid category. Must be men, women, or children',
  })
  category: ProductCategory;

  @IsString()
  @IsNotEmpty({ message: 'Sub-category is required' })
  subCategory: string;

  @IsArray()
  @IsString({ each: true })
  size: string[];

  @IsArray()
  @IsString({ each: true })
  color: string[];

  @IsNumber()
  stock: number;

  @IsOptional()
  @IsUrl({}, { message: 'Please provide a valid URL' })
  imageUrl?: string;
}

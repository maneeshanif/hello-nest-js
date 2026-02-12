import {
  IsString,
  IsNumber,
  IsArray,
  IsUrl,
  IsOptional,
  IsEnum,
  IsBoolean,
} from 'class-validator';
import { ProductCategory } from '../../common/enums/product-category.enum';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsEnum(ProductCategory, {
    message: 'Invalid category. Must be men, women, or children',
  })
  category?: ProductCategory;

  @IsOptional()
  @IsString()
  subCategory?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  size?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  color?: string[];

  @IsOptional()
  @IsNumber()
  stock?: number;

  @IsOptional()
  @IsUrl({}, { message: 'Please provide a valid URL' })
  imageUrl?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

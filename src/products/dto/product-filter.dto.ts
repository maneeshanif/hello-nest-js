import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ProductCategory } from '../../common/enums/product-category.enum';

export class ProductFilterDto {
  @IsOptional()
  @IsEnum(ProductCategory, { message: 'Invalid category' })
  category?: ProductCategory;

  @IsOptional()
  @IsString()
  subCategory?: string;

  @IsOptional()
  @IsString()
  search?: string;
}

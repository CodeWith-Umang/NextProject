import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Min,
  Matches,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateSubCategoryDto {
  @IsNotEmpty({ message: 'SubCategory name is required' })
  @IsString({ message: 'SubCategory name must be text' })
  @Length(2, 250, {
    message: 'SubCategory name must be between 2 and 250 characters',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  subCategoryName: string;

  @Type(() => Number)
  @IsInt({ message: 'CategoryId must be number' })
  @Min(1, { message: 'CategoryId must be valid' })
  categoryId: number;

  @Type(() => Number)
  @IsInt({ message: 'UserId must be number' })
  @Min(1, { message: 'UserId must be valid' })
  userId: number;

  @Type(() => Boolean)
  @IsBoolean({ message: 'isExpense must be true or false' })
  isExpense: boolean;

  @Type(() => Boolean)
  @IsBoolean({ message: 'isIncome must be true or false' })
  isIncome: boolean;

  @IsOptional()
  @IsString({ message: 'Description must be text' })
  @MaxLength(500, {
    message: 'Description cannot exceed 500 characters',
  })
  description?: string;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean({ message: 'isActive must be true or false' })
  isActive?: boolean = true;

  @IsNotEmpty({ message: 'Sequence is required' })
  @Matches(/^\d+(\.\d{1,2})?$/, {
    message: 'Sequence must be valid decimal with max 2 digits',
  })
  sequence: string;

  @IsOptional()
  @IsString({ message: 'LogoPath must be text' })
  logoPath?: string;
}

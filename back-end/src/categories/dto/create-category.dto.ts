import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Min,
  Validate,
  IsNumber,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateCategoryDto {
  @IsNotEmpty({ message: 'Category name is required' })
  @IsString({ message: 'Category name must be text' })
  @Length(2, 100, {
    message: 'Category name must be between 2 and 100 characters',
  })
  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.trim().charAt(0).toUpperCase() +
        value.trim().slice(1).toLowerCase()
      : value,
  )
  categoryName: string;

  @IsOptional()
  @IsString({ message: 'Description must be text' })
  @MaxLength(300, {
    message: 'Description cannot be longer than 300 characters',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  description?: string;

  @Type(() => Boolean)
  @IsBoolean({ message: 'isExpense must be true or false' })
  isExpense: boolean;

  @Type(() => Boolean)
  @IsBoolean({ message: 'isIncome must be true or false' })
  isIncome: boolean;

  @IsOptional()
  @IsString({ message: 'Logo path must be text' })
  @MaxLength(250, { message: 'Logo path is too long' })
  logoPath?: string;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean({ message: 'IsActive must be true or false' })
  isActive?: boolean = true;

  @Type(() => Number)
  @IsInt({ message: 'User id must be a number' })
  @Min(1, { message: 'User id must be valid' })
  userId: number;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Sequence must have max 2 decimal places' },
  )
  sequence: string;
}

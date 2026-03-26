import {
  IsDateString,
  IsInt,
  IsNumber,
  IsNotEmpty,
  MaxLength,
  IsString,
  IsOptional,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateIncomeDto {
  @IsDateString({}, { message: 'Income date must be valid' })
  incomeDate: string;

  @IsInt({ message: 'Category ID must be integer' })
  @Transform(({ value }) => Number(value))
  categoryId: number;

  @IsInt({ message: 'SubCategory ID must be integer' })
  @Transform(({ value }) => Number(value))
  subCategoryId: number;

  @IsInt({ message: 'People ID must be integer' })
  @Transform(({ value }) => Number(value))
  peopleId: number;

  @IsInt({ message: 'Project ID must be integer' })
  @Transform(({ value }) => Number(value))
  projectId: number;

  @IsNumber({}, { message: 'Amount must be number' })
  @Min(0, { message: 'Amount must be positive' })
  @Transform(({ value }) => Number(value))
  amount: number;

  @IsString({ message: 'Income detail must be string' })
  @MaxLength(500)
  @Transform(({ value }) => value?.trim())
  incomeDetail: string;

  @IsOptional()
  @IsString()
  @MaxLength(250)
  attachmentPath?: string;

  @IsString({ message: 'Description must be string' })
  @MaxLength(500)
  @Transform(({ value }) => value?.trim())
  description: string;

  @IsInt({ message: 'User ID must be integer' })
  @Transform(({ value }) => Number(value))
  userId: number;
}

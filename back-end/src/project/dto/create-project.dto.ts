import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsDateString,
  IsBoolean,
  IsNumber,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateProjectDto {
  @IsString({ message: 'Project name must be a string' })
  @IsNotEmpty({ message: 'Project name is required' })
  @MaxLength(250, { message: 'Project name cannot exceed 250 characters' })
  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.trim().charAt(0).toUpperCase() + value.trim().slice(1)
      : value,
  )
  projectName: string;

  @IsOptional()
  @IsString({ message: 'Project logo must be a string' })
  @MaxLength(250, { message: 'Project logo cannot exceed 250 characters' })
  @Transform(({ value }) => value?.trim())
  projectLogo?: string;

  @IsDateString({}, { message: 'Project start date must be a valid ISO date' })
  @IsNotEmpty({ message: 'Project start date is required' })
  projectStartDate: string;

  @IsOptional()
  @IsDateString({}, { message: 'Project end date must be a valid ISO date' })
  projectEndDate?: string;

  @IsString({ message: 'Project detail must be a string' })
  @IsNotEmpty({ message: 'Project detail is required' })
  @MaxLength(500, { message: 'Project detail cannot exceed 500 characters' })
  @Transform(({ value }) => value?.trim())
  projectDetail: string;

  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description is required' })
  @MaxLength(500, { message: 'Description cannot exceed 500 characters' })
  @Transform(({ value }) => value?.trim())
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @Transform(({ value }) => Number(value))
  userId: number;

  @IsOptional()
  @IsBoolean({ message: 'IsActive must be true or false' })
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  isActive?: boolean;
}

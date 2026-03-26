import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  IsOptional,
  MaxLength,
  IsInt,
  Min,
  IsBoolean,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreatePeopleDto {
  @IsNotEmpty()
  @IsString()
  @Length(2, 50)
  peopleCode: string;

  @IsNotEmpty()
  @IsString()
  @Length(6, 50)
  password: string;

  @IsNotEmpty()
  @IsString()
  @Length(2, 250)
  peopleName: string;

  @IsEmail()
  email: string;

  @Matches(/^[0-9]{10}$/, {
    message: 'Mobile must be 10 digits',
  })
  mobileNo: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  userId: number;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean = true;
}

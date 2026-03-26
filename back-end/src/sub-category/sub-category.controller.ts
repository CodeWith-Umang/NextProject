import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';

import { SubCategoryService } from './sub-category.service';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';

import { FileInterceptor } from '@nestjs/platform-express';
import { createMulterConfig } from 'src/common/config/multer.config';

@Controller('subcategories')
export class SubCategoryController {
  constructor(private service: SubCategoryService) { }

  @Post()
  @UseInterceptors(FileInterceptor('file', createMulterConfig('subcategories')))
  create(
    @Body() dto: CreateSubCategoryDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    console.log('isExpense raw:', dto.isExpense, typeof dto.isExpense);
    console.log('isIncome raw:', dto.isIncome, typeof dto.isIncome);

    return this.service.create(dto, file);
  }

  @Get()
  findAll(
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query('userId') userId: string,
    @Query('categoryId') categoryId: string,
  ) {
    const pageNumber = page ? parseInt(page) : 1;
    const limitNumber = limit ? parseInt(limit) : 10;
    const userIdNumber = userId ? parseInt(userId) : undefined;
    const categoryIdNumber = categoryId ? parseInt(categoryId) : undefined;

    return this.service.findAll(pageNumber, limitNumber, userIdNumber, categoryIdNumber);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file', createMulterConfig('subcategories')))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSubCategoryDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.update(id, dto, file);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}

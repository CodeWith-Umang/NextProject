import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
  Get,
  Query,
} from '@nestjs/common';

import { PeopleService } from './people.service';
import { CreatePeopleDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

import { FileInterceptor } from '@nestjs/platform-express';
import { createMulterConfig } from 'src/common/config/multer.config';

@Controller('peoples')
export class PeopleController {
  constructor(private service: PeopleService) { }

  @Post()
  @UseInterceptors(FileInterceptor('file', createMulterConfig('peoples')))
  create(
    @Body() dto: CreatePeopleDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.create(dto, file);
  }

  @Get()
  findAll(
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query('userId') userId: string,
  ) {
    const pageNumber = page ? parseInt(page) : 1;
    const limitNumber = limit ? parseInt(limit) : 10;
    const userIdNumber = userId ? parseInt(userId) : undefined;

    return this.service.findAll(pageNumber, limitNumber, userIdNumber);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file', createMulterConfig('peoples')))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePersonDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.update(id, dto, file);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}

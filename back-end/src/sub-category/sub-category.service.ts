import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SubCategory } from './entities/sub-category.entity';
import { Category } from '../categories/entities/category.entity';
import { User } from '../users/entities/user.entity';

import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';

import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class SubCategoryService {
  constructor(
    @InjectRepository(SubCategory)
    private subCategoryRepo: Repository<SubCategory>,

    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) { }

  private validateType(isExpense: boolean, isIncome: boolean) {
    console.log(
      `In ValidateType isExpense ${isExpense} ----- isIncome ${isIncome}`,
    );
    if (isExpense === isIncome) {
      throw new BadRequestException('Must be expense OR income');
    }
  }

  private async ensureUser(userId: number) {
    const exists = await this.userRepo.exist({ where: { userId } });
    if (!exists) throw new BadRequestException('User not found');
  }

  private async ensureCategory(categoryId: number) {
    const exists = await this.categoryRepo.findOne({ where: { categoryId } });
    if (!exists) throw new BadRequestException('Category not found');
  }

  private async ensureDuplicate(
    name: string,
    userId: number,
    categoryId: number,
    excludeId?: number,
  ) {
    const existing = await this.subCategoryRepo.findOne({
      where: { subCategoryName: name, userId, categoryId },
    });

    if (existing && existing.subCategoryId !== excludeId) {
      throw new BadRequestException('SubCategory already exists');
    }
  }

  async create(dto: CreateSubCategoryDto, file?: Express.Multer.File) {
    try {
      console.log('isExpense raw:', dto.isExpense, typeof dto.isExpense);
      console.log('isIncome raw:', dto.isIncome, typeof dto.isIncome);

      this.validateType(dto.isExpense, dto.isIncome);

      await this.ensureUser(dto.userId);
      await this.ensureCategory(dto.categoryId);
      await this.ensureDuplicate(
        dto.subCategoryName,
        dto.userId,
        dto.categoryId,
      );

      if (file) {
        dto.logoPath = `uploads/subcategories/${file.filename}`;
      }

      const entity = this.subCategoryRepo.create({
        subCategoryName: dto.subCategoryName,
        categoryId: dto.categoryId,
        userId: dto.userId,
        isExpense: dto.isExpense,
        isIncome: dto.isIncome,
        isActive: dto.isActive,
        description: dto.description,
        logoPath: dto.logoPath,
        sequence: dto.sequence,
      });

      return await this.subCategoryRepo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(page = 1, limit = 10, userId?: number, categoryId?: number) {
    const where: any = {};
    if (userId) where.userId = userId;
    if (categoryId) where.categoryId = categoryId;

    const [data, total] = await this.subCategoryRepo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { subCategoryId: 'DESC' },
    });

    return { total, page, limit, data };
  }

  async findOne(id: number) {
    const data = await this.subCategoryRepo.findOne({
      where: { subCategoryId: id },
    });

    if (!data) throw new NotFoundException('SubCategory not found');

    return data;
  }

  async update(
    id: number,
    dto: UpdateSubCategoryDto,
    file?: Express.Multer.File,
  ) {
    try {
      const existing = await this.findOne(id);

      if (dto.userId) await this.ensureUser(dto.userId);
      if (dto.categoryId) await this.ensureCategory(dto.categoryId);

      if (dto.isExpense !== undefined && dto.isIncome !== undefined) {
        this.validateType(dto.isExpense, dto.isIncome);
      }

      const name = dto.subCategoryName ?? existing.subCategoryName;
      const userId = dto.userId ?? existing.userId;
      const categoryId = dto.categoryId ?? existing.categoryId;

      await this.ensureDuplicate(name, userId, categoryId, id);

      if (file) {
        if (existing.logoPath) deleteFile(existing.logoPath);
        dto.logoPath = `uploads/subcategories/${file.filename}`;
      }

      Object.assign(existing, dto);

      return await this.subCategoryRepo.save(existing);
    } catch (err) {
      throw err;
    }
  }

  async remove(id: number) {
    const data = await this.findOne(id);

    if (data.logoPath) deleteFile(data.logoPath);

    await this.subCategoryRepo.remove(data);

    return { message: 'Deleted successfully' };
  }
}

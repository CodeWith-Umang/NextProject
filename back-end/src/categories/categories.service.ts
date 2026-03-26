import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Category } from './entities/category.entity';
import { User } from 'src/users/entities/user.entity';

import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  // ---------- Helpers ----------

  private validateType(isExpense: boolean, isIncome: boolean) {
    if (isExpense === isIncome) {
      throw new BadRequestException(
        'Category must be either expense OR income',
      );
    }
  }

  private async ensureUserExists(userId: number) {
    const exists = await this.userRepo.exist({ where: { userId } });
    if (!exists) throw new BadRequestException('User not found');
  }

  private async ensureNoDuplicate(
    name: string,
    userId: number,
    excludeId?: number,
  ) {
    const existing = await this.categoryRepo.findOne({
      where: { categoryName: name, userId },
    });

    if (existing && existing.categoryId !== excludeId) {
      throw new BadRequestException('Category already exists');
    }
  }

  private buildLogoPath(file?: Express.Multer.File) {
    if (!file) return undefined;
    return `uploads/categories/${file.filename}`;
  }

  // ---------- Create ----------

  async create(dto: CreateCategoryDto, file?: Express.Multer.File) {
    this.validateType(dto.isExpense, dto.isIncome);

    await this.ensureUserExists(dto.userId);
    await this.ensureNoDuplicate(dto.categoryName, dto.userId);

    const logoPath = this.buildLogoPath(file);

    const category = this.categoryRepo.create({
      ...dto,
      logoPath,
    });

    return await this.categoryRepo.save(category);
  }

  // ---------- Find All ----------

  async findAll(page = 1, limit = 10, userId?: number, isExpense?: boolean, isIncome?: boolean) {
    const where: any = {};
    if (userId) {
      where.userId = userId;
    }
    if (isExpense !== undefined) {
      where.isExpense = isExpense;
    }
    if (isIncome !== undefined) {
      where.isIncome = isIncome;
    }

    const [data, total] = await this.categoryRepo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { categoryId: 'DESC' },
    });

    return { total, page, limit, data };
  }

  // ---------- Find One ----------

  async findOne(id: number) {
    const category = await this.categoryRepo.findOne({
      where: { categoryId: id },
    });

    if (!category) throw new NotFoundException('Category not found');

    return category;
  }

  // ---------- Update ----------

  async update(id: number, dto: UpdateCategoryDto, file?: Express.Multer.File) {
    const category = await this.findOne(id);

    if (dto.userId) {
      await this.ensureUserExists(dto.userId);
    }

    if (dto.isExpense !== undefined && dto.isIncome !== undefined) {
      this.validateType(dto.isExpense, dto.isIncome);
    }

    const newName = dto.categoryName ?? category.categoryName;
    const newUserId = dto.userId ?? category.userId;

    await this.ensureNoDuplicate(newName, newUserId, id);

    if (file) {
      if (category.logoPath) {
        deleteFile(category.logoPath);
      }
      dto.logoPath = this.buildLogoPath(file);
    }

    Object.assign(category, dto);

    return await this.categoryRepo.save(category);
  }

  // ---------- Remove ----------

  async remove(id: number) {
    const category = await this.findOne(id);

    if (category.logoPath) {
      deleteFile(category.logoPath);
    }

    await this.categoryRepo.remove(category);

    return { message: 'Category deleted successfully' };
  }
}

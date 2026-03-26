import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Income } from './entities/income.entity';
import { Repository } from 'typeorm';
import { CreateIncomeDto } from './dto/create-income.dto';
import { UpdateIncomeDto } from './dto/update-income.dto';
import { Category } from 'src/categories/entities/category.entity';
import { SubCategory } from 'src/sub-category/entities/sub-category.entity';
import { People } from 'src/people/entities/person.entity';
import { Project } from 'src/project/entities/project.entity';
import { User } from 'src/users/entities/user.entity';
import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class IncomeService {
  constructor(
    @InjectRepository(Income) private readonly repo: Repository<Income>,
    @InjectRepository(Category) private readonly categoryRepo: Repository<Category>,
    @InjectRepository(SubCategory) private readonly subRepo: Repository<SubCategory>,
    @InjectRepository(People) private readonly peopleRepo: Repository<People>,
    @InjectRepository(Project) private readonly projectRepo: Repository<Project>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) { }

  // FK validation
  private async ensureFK(dto: CreateIncomeDto) {
    const catEntity = await this.categoryRepo.findOne({ where: { categoryId: dto.categoryId } });
    if (!catEntity) throw new BadRequestException('Category not found');
    if (!catEntity.isIncome) throw new BadRequestException('Selected category is not an income type');

    const [sub, people, project, user] = await Promise.all([
      this.subRepo.exists({ where: { subCategoryId: dto.subCategoryId } }),
      this.peopleRepo.exists({ where: { peopleId: dto.peopleId } }),
      this.projectRepo.exists({ where: { projectId: dto.projectId } }),
      this.userRepo.exists({ where: { userId: dto.userId } }),
    ]);
    if (!sub) throw new BadRequestException('SubCategory not found');
    if (!people) throw new BadRequestException('People not found');
    if (!project) throw new BadRequestException('Project not found');
    if (!user) throw new BadRequestException('User not found');
  }

  // Duplicate check FIRST
  private async checkDuplicate(dto: CreateIncomeDto) {
    const exists = await this.repo.findOne({
      where: {
        incomeDate: new Date(dto.incomeDate),
        amount: dto.amount,
        userId: dto.userId,
        projectId: dto.projectId,
      },
    });

    if (exists) throw new BadRequestException('Duplicate income entry');
  }

  async create(dto: CreateIncomeDto, file?: Express.Multer.File) {
    try {
      await this.checkDuplicate(dto);
      await this.ensureFK(dto);

      const entity = this.repo.create({
        ...dto,
        incomeDate: new Date(dto.incomeDate),
        attachmentPath: file?.filename,
      });

      return await this.repo.save(entity);
    } catch (err) {
      if (file) deleteFile(`uploads/incomes/${file.filename}`);
      throw err;
    }
  }

  async update(id: number, dto: UpdateIncomeDto, file?: Express.Multer.File) {
    try {
      const income = await this.repo.findOne({
        where: { incomeId: id },
      });

      if (!income) throw new NotFoundException('Income not found');

      if (file) {
        if (income.attachmentPath) {
          deleteFile(`uploads/incomes/${income.attachmentPath}`);
        }
        income.attachmentPath = file.filename;
      }

      Object.assign(income, dto);

      return await this.repo.save(income);
    } catch (err) {
      if (file) deleteFile(`uploads/incomes/${file.filename}`);
      throw err;
    }
  }

  async findAll(page = 1, limit = 10, userId?: number) {
    const query = this.repo.createQueryBuilder('income')
      .leftJoinAndSelect('income.category', 'category')
      .leftJoinAndSelect('income.subCategory', 'subCategory')
      .leftJoinAndSelect('income.people', 'people')
      .leftJoinAndSelect('income.project', 'project')
      .orderBy('income.incomeId', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (userId) {
      query.where('income.userId = :userId', { userId });
    }

    const [data, total] = await query.getManyAndCount();

    return { page, limit, total, data };
  }

  async findOne(id: number) {
    const income = await this.repo.findOne({
      where: { incomeId: id },
    });

    if (!income) throw new NotFoundException('Income not found');
    return income;
  }

  async remove(id: number) {
    const income = await this.repo.findOne({
      where: { incomeId: id },
    });

    if (!income) throw new NotFoundException('Income not found');

    if (income.attachmentPath) {
      deleteFile(`uploads/incomes/${income.attachmentPath}`);
    }

    return await this.repo.remove(income);
  }
}

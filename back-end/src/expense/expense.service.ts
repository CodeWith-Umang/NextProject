import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Expense } from './entities/expense.entity';
import { Repository } from 'typeorm';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { Category } from 'src/categories/entities/category.entity';
import { SubCategory } from 'src/sub-category/entities/sub-category.entity';
import { People } from 'src/people/entities/person.entity';
import { Project } from 'src/project/entities/project.entity';
import { User } from 'src/users/entities/user.entity';
import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectRepository(Expense) private repo: Repository<Expense>,
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    @InjectRepository(SubCategory) private subRepo: Repository<SubCategory>,
    @InjectRepository(People) private peopleRepo: Repository<People>,
    @InjectRepository(Project) private projectRepo: Repository<Project>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) { }

  private async checkDuplicate(dto: CreateExpenseDto) {
    const exists = await this.repo.findOne({
      where: {
        expenseDate: new Date(dto.expenseDate),
        amount: dto.amount,
        userId: dto.userId,
        projectId: dto.projectId,
      },
    });

    if (exists) throw new BadRequestException('Duplicate expense entry');
  }

  private async ensureFK(dto: CreateExpenseDto) {
    const catEntity = await this.categoryRepo.findOne({ where: { categoryId: dto.categoryId } });
    if (!catEntity) throw new BadRequestException('Category not found');
    if (!catEntity.isExpense) throw new BadRequestException('Selected category is not an expense type');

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

  async create(dto: CreateExpenseDto, file?: Express.Multer.File) {
    try {
      await this.checkDuplicate(dto);
      await this.ensureFK(dto);

      const entity = this.repo.create({
        ...dto,
        expenseDate: new Date(dto.expenseDate),
        attachmentPath: file?.filename,
      });

      return await this.repo.save(entity);
    } catch (err) {
      if (file) deleteFile(`uploads/expenses/${file.filename}`);
      throw err;
    }
  }

  async findAll(page = 1, limit = 10, userId?: number) {
    const query = this.repo.createQueryBuilder('expense')
      .leftJoinAndSelect('expense.category', 'category')
      .leftJoinAndSelect('expense.subCategory', 'subCategory')
      .leftJoinAndSelect('expense.people', 'people')
      .leftJoinAndSelect('expense.project', 'project')
      .orderBy('expense.expenseId', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (userId) {
      query.where('expense.userId = :userId', { userId });
    }

    const [data, total] = await query.getManyAndCount();

    return { page, limit, total, data };
  }

  async findOne(id: number) {
    const expense = await this.repo.findOne({
      where: { expenseId: id },
    });

    if (!expense) throw new NotFoundException('Expense not found');
    return expense;
  }

  async update(id: number, dto: UpdateExpenseDto, file?: Express.Multer.File) {
    try {
      const expense = await this.repo.findOne({
        where: { expenseId: id },
      });

      if (!expense) throw new NotFoundException('Expense not found');

      if (file) {
        if (expense.attachmentPath) {
          deleteFile(`uploads/expenses/${expense.attachmentPath}`);
        }
        expense.attachmentPath = file.filename;
      }

      Object.assign(expense, dto);

      return await this.repo.save(expense);
    } catch (err) {
      if (file) deleteFile(`uploads/expenses/${file.filename}`);
      throw err;
    }
  }

  async remove(id: number) {
    const expense = await this.repo.findOne({
      where: { expenseId: id },
    });

    if (!expense) throw new NotFoundException('Expense not found');

    if (expense.attachmentPath) {
      deleteFile(`uploads/expenses/${expense.attachmentPath}`);
    }

    return await this.repo.remove(expense);
  }
}

import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { People } from './entities/person.entity';
import { User } from '../users/entities/user.entity';

import { CreatePeopleDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class PeopleService {
  constructor(
    @InjectRepository(People)
    private repo: Repository<People>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) { }

  private async ensureUser(userId: number) {
    const exists = await this.userRepo.exist({ where: { userId } });
    if (!exists) throw new BadRequestException('User not found');
  }

  private async checkDuplicate(dto: Partial<CreatePeopleDto | UpdatePersonDto>, excludeId?: number) {
    if (dto.email) {
      const existingEmail = await this.repo.findOne({
        where: { email: dto.email },
      });
      if (existingEmail && existingEmail.peopleId !== excludeId) {
        throw new BadRequestException('Email already exists');
      }
    }

    if (dto.mobileNo) {
      const existingMobile = await this.repo.findOne({
        where: { mobileNo: dto.mobileNo },
      });
      if (existingMobile && existingMobile.peopleId !== excludeId) {
        throw new BadRequestException('Mobile number already exists');
      }
    }

    if (dto.peopleCode) {
      const existingCode = await this.repo.findOne({
        where: { peopleCode: dto.peopleCode, userId: dto.userId },
      });
      if (existingCode && existingCode.peopleId !== excludeId) {
        throw new BadRequestException('People code already exists');
      }
    }
  }

  async findAll(page = 1, limit = 10, userId?: number) {
    // DATA QUERY
    const dataQuery = this.repo
      .createQueryBuilder('people')
      .leftJoin('people.user', 'user')
      .leftJoin('Income', 'income', 'income.peopleId = people.peopleId AND income.userId = people.userId')
      .leftJoin('Expense', 'expense', 'expense.peopleId = people.peopleId AND expense.userId = people.userId')
      .select([
        'people.peopleId AS peopleId',
        'people.peopleCode AS peopleCode',
        'people.peopleName AS peopleName',
        'people.email AS email',
        'people.mobileNo AS mobileNo',
        'people.description AS description',
        'people.userId AS userId',
        'user.userName AS userName',
        'COALESCE(SUM(income.amount), 0) AS totalIncome',
        'COALESCE(SUM(expense.amount), 0) AS totalExpense',
      ])
      .groupBy('people.peopleId')
      .addGroupBy('people.peopleCode')
      .addGroupBy('people.peopleName')
      .addGroupBy('people.email')
      .addGroupBy('people.mobileNo')
      .addGroupBy('people.description')
      .addGroupBy('people.userId')
      .addGroupBy('user.userName');

    if (userId) {
      dataQuery.where('people.userId = :userId', { userId });
    }

    dataQuery
      .orderBy('people.peopleId', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const peoples = await dataQuery.getRawMany();

    const countQuery = this.repo.createQueryBuilder('people');
    if (userId) countQuery.where('people.userId = :userId', { userId });
    const total = await countQuery.getCount();

    return {
      page,
      limit,
      total,
      data: peoples,
    };
  }

  async findOne(id: number) {
    const data = await this.repo.findOne({ where: { peopleId: id } });
    if (!data) throw new NotFoundException('People not found');
    return data;
  }

  async create(dto: CreatePeopleDto, file?: Express.Multer.File) {
    try {
      await this.ensureUser(dto.userId);
      await this.checkDuplicate(dto);

      const entity = this.repo.create({
        peopleCode: dto.peopleCode,
        password: dto.password,
        peopleName: dto.peopleName,
        email: dto.email,
        mobileNo: dto.mobileNo,
        description: dto.description,
        userId: dto.userId,
        isActive: dto.isActive,
      });

      return await this.repo.save(entity);
    } catch (err) {
      if (file) deleteFile(`uploads/peoples/${file.filename}`);
      throw err;
    }
  }

  async update(id: number, dto: UpdatePersonDto, file?: Express.Multer.File) {
    const existing = await this.findOne(id);

    if (dto.userId) await this.ensureUser(dto.userId);

    const merged = { ...existing, ...dto };
    await this.checkDuplicate({
      email: merged.email,
      mobileNo: merged.mobileNo,
      peopleCode: merged.peopleCode,
      userId: merged.userId,
    }, id);

    Object.assign(existing, dto);

    return await this.repo.save(existing);
  }

  async remove(id: number) {
    const data = await this.findOne(id);
    await this.repo.remove(data);
    return { message: 'Deleted successfully' };
  }
}

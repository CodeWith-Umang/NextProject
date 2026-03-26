import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private projectRepo: Repository<Project>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) { }

  // Ensure user exists
  private async ensureUser(userId: number) {
    const exists = await this.userRepo.exists({
      where: { userId },
    });

    if (!exists) throw new BadRequestException('User not found');
  }

  // Check duplicate project name per user
  private async checkDuplicate(
    projectName: string,
    userId: number,
    excludeId?: number,
  ) {
    const exists = await this.projectRepo.findOne({
      where: { projectName, userId },
    });

    if (exists && exists.projectId !== excludeId) {
      throw new BadRequestException('Project name already exists');
    }
  }

  // Create
  async create(dto: CreateProjectDto, file?: Express.Multer.File) {
    try {
      await this.ensureUser(dto.userId);
      await this.checkDuplicate(dto.projectName, dto.userId);
      
      const start = new Date(dto.projectStartDate);
      const end = dto.projectEndDate ? new Date(dto.projectEndDate) : null;

      if (end && end <= start) {
        throw new BadRequestException('End date must be after start date');
      }

      const entity = this.projectRepo.create({
        ...dto,
        projectLogo: file?.filename ?? dto.projectLogo,
        isActive: dto.isActive ?? true,
      });

      return await this.projectRepo.save(entity);
    } catch (err) {
      if (file) deleteFile(`uploads/projects/${file.filename}`);
      throw err;
    }
  }

  // Find all with pagination
  async findAll(page = 1, limit = 10, userId?: number) {
    try {
      const query = this.projectRepo
        .createQueryBuilder('project')
        .leftJoin('project.user', 'user')
        .select([
          'project.projectId AS projectId',
          'project.projectName AS projectName',
          'project.projectLogo AS projectLogo',
          'project.projectStartDate AS projectStartDate',
          'project.projectEndDate AS projectEndDate',
          'project.projectDetail AS projectDetail',
          'project.description AS description',
          'project.userId AS userId',
          'project.created AS created',
          'project.modified AS modified',
          'project.isActive AS isActive',
          'user.userName AS userName',
        ])
        .addSelect(
          '(SELECT COALESCE(SUM(amount), 0) FROM incomes WHERE incomes.ProjectID = project.projectId)',
          'totalIncome',
        )
        .addSelect(
          '(SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE expenses.ProjectID = project.projectId)',
          'totalExpense',
        )
        .where('project.isActive = :active', { active: true });

      if (userId) {
        query.andWhere('project.userId = :userId', { userId });
      }

      query
        .orderBy('project.projectId', 'DESC')
        .offset((page - 1) * limit)
        .limit(limit);

      const data = await query.getRawMany();

      const countQuery = this.projectRepo.createQueryBuilder('project')
        .where('project.isActive = :active', { active: true });
      if (userId) countQuery.andWhere('project.userId = :userId', { userId });
      const total = await countQuery.getCount();

      return { page, limit, total, data };
    } catch (err) {
      throw err;
    }
  }

  // Find one
  async findOne(id: number) {
    try {
      const project = await this.projectRepo.findOne({
        where: { projectId: id },
      });

      if (!project) throw new NotFoundException('Project not found');

      return project;
    } catch (err) {
      throw err;
    }
  }

  // Update
  async update(id: number, dto: UpdateProjectDto, file?: Express.Multer.File) {
    try {
      const project = await this.projectRepo.findOne({
        where: { projectId: id },
      });

      if (!project) throw new NotFoundException('Project not found');

      if (dto.userId) await this.ensureUser(dto.userId);

      if (dto.projectName) {
        await this.checkDuplicate(
          dto.projectName,
          dto.userId ?? project.userId,
          id,
        );
      }

      // Date validation
      const start = dto.projectStartDate
        ? new Date(dto.projectStartDate)
        : project.projectStartDate;

      const end = dto.projectEndDate
        ? new Date(dto.projectEndDate)
        : project.projectEndDate;

      if (end && start && end <= start) {
        throw new BadRequestException('End date must be after start date');
      }

      // Replace logo
      if (file) {
        if (project.projectLogo) {
          deleteFile(`uploads/projects/${project.projectLogo}`);
        }
        project.projectLogo = file.filename;
      }

      Object.assign(project, dto);

      return await this.projectRepo.save(project);
    } catch (err) {
      if (file) deleteFile(`uploads/projects/${file.filename}`);
      throw err;
    }
  }

  // Soft delete
  async remove(id: number) {
    try {
      const project = await this.projectRepo.findOne({
        where: { projectId: id },
      });

      if (!project) throw new NotFoundException('Project not found');

      project.isActive = false;

      return await this.projectRepo.save(project);
    } catch (err) {
      throw err;
    }
  }
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { IncomeService } from './income.service';
import { IncomeController } from './income.controller';
import { Income } from './entities/income.entity';

import { Category } from 'src/categories/entities/category.entity';
import { SubCategory } from 'src/sub-category/entities/sub-category.entity';
import { People } from 'src/people/entities/person.entity';
import { Project } from 'src/project/entities/project.entity';
import { User } from 'src/users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Income,
      Category,
      SubCategory,
      People,
      Project,
      User,
    ]),
  ],
  controllers: [IncomeController],
  providers: [IncomeService],
})
export class IncomeModule {}
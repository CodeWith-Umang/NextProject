import { Module } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { ExpenseController } from './expense.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { People } from 'src/people/entities/person.entity';
import { Project } from 'src/project/entities/project.entity';
import { Category } from 'src/categories/entities/category.entity';
import { SubCategory } from 'src/sub-category/entities/sub-category.entity';
import { Expense } from './entities/expense.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Project,
      People,
      Category,
      SubCategory,
      Expense,
    ]),
  ],
  controllers: [ExpenseController],
  providers: [ExpenseService],
  exports: [ExpenseService]
})
export class ExpenseModule {}

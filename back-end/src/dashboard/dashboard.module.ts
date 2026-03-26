import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Income } from '../income/entities/income.entity';
import { Expense } from '../expense/entities/expense.entity';
import { Category } from '../categories/entities/category.entity';
import { People } from '../people/entities/person.entity';
import { Project } from '../project/entities/project.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Income, Expense, Category, People, Project]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule { }

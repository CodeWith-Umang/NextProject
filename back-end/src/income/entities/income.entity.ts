import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Category } from 'src/categories/entities/category.entity';
import { SubCategory } from 'src/sub-category/entities/sub-category.entity';
import { People } from 'src/people/entities/person.entity';
import { Project } from 'src/project/entities/project.entity';
import { User } from 'src/users/entities/user.entity';

@Entity('incomes')
@Index('IDX_INCOME_USER_DATE', ['userId', 'incomeDate'])
export class Income {
  @PrimaryGeneratedColumn({ name: 'IncomeID' })
  incomeId: number;

  @Column({ name: 'IncomeDate', type: 'datetime' })
  incomeDate: Date;

  @Column({ name: 'CategoryID' })
  categoryId: number;

  @Column({ name: 'SubCategoryID' })
  subCategoryId: number;

  @Column({ name: 'PeopleID' })
  peopleId: number;

  @Column({ name: 'ProjectID' })
  projectId: number;

  @Column({ name: 'Amount', type: 'decimal', precision: 18, scale: 2 })
  amount: number;

  @Column({ name: 'IncomeDetail', length: 500 })
  incomeDetail: string;

  @Column({ name: 'AttachmentPath', length: 250, nullable: true })
  attachmentPath?: string;

  @Column({ name: 'Description', length: 500 })
  description: string;

  @Column({ name: 'UserID' })
  userId: number;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'CategoryID' })
  category: Category;

  @ManyToOne(() => SubCategory)
  @JoinColumn({ name: 'SubCategoryID' })
  subCategory: SubCategory;

  @ManyToOne(() => People)
  @JoinColumn({ name: 'PeopleID' })
  people: People;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'ProjectID' })
  project: Project;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'UserID' })
  user: User;

  @CreateDateColumn({ name: 'Created', type: 'datetime' })
  created: Date;

  @UpdateDateColumn({ name: 'Modified', type: 'datetime' })
  modified: Date;
}

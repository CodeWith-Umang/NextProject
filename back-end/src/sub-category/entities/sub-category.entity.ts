import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ValueTransformer,
} from 'typeorm';

export const bitTransformer: ValueTransformer = {
  from: (value: Buffer | number) => {
    if (value === null) return null;
    if (Buffer.isBuffer(value)) return value[0] === 1;
    return value === 1;
  },
  to: (value: boolean) => (value ? 1 : 0),
};

@Entity('Sub_Categories')
@Index(['userId', 'categoryId', 'subCategoryName'], { unique: true })
export class SubCategory {
  @PrimaryGeneratedColumn({ name: 'SubCategoryID' })
  subCategoryId: number;

  @Column({ name: 'CategoryID' })
  categoryId: number;

  @Column({ name: 'SubCategoryName', length: 250 })
  subCategoryName: string;

  @Column({ name: 'LogoPath', length: 250, nullable: true })
  logoPath: string;

  @Column({ name: 'Description', length: 500, nullable: true })
  description: string;

  @Column({ name: 'UserID' })
  userId: number;

  @Column({
    name: 'IsExpense',
    type: 'bit',
    width: 1,
    transformer: bitTransformer,
  })
  isExpense: boolean;

  @Column({
    name: 'IsIncome',
    type: 'bit',
    width: 1,
    transformer: bitTransformer,
  })
  isIncome: boolean;

  @Column({
    name: 'IsActive',
    type: 'bit',
    width: 1,
    transformer: bitTransformer,
    default: true,
  })
  isActive: boolean;

  @Column({
    name: 'Sequence',
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  sequence: string;

  @CreateDateColumn({ name: 'Created', type: 'datetime' })
  created: Date;

  @UpdateDateColumn({ name: 'Modified', type: 'datetime' })
  modified: Date;
}

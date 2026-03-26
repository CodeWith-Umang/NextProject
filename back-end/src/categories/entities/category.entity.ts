import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ValueTransformer,
} from 'typeorm';

export const bitTransformer: ValueTransformer = {
  // Convert Database Value -> JavaScript Boolean
  from: (value: Buffer | number) => {
    if (value === null) return null;

    // If it comes back as a Buffer (standard for BIT)
    if (Buffer.isBuffer(value)) {
      return value[0] === 1;
    }

    // If it comes back as a number (sometimes happens)
    return value === 1;
  },

  // Convert JavaScript Boolean -> Database Value
  to: (value: boolean) => (value ? 1 : 0),
};

@Entity('Categories')
export class Category {
  @PrimaryGeneratedColumn({ name: 'CategoryID' })
  categoryId: number;

  @Index()
  @Column({ name: 'CategoryName', length: 250 })
  categoryName: string;

  @Column({ name: 'Description', length: 500, nullable: true })
  description: string;

  @Column({ name: 'LogoPath', length: 250, nullable: true })
  logoPath: string;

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
    type: 'boolean',
    width: 1,
    transformer: bitTransformer,
    default: true,
  })
  isActive: boolean;

  @Column({ name: 'UserID' })
  userId: number;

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

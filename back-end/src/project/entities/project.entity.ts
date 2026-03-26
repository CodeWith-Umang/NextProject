import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ValueTransformer,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from 'src/users/entities/user.entity';

export const bitTransformer: ValueTransformer = {
  from: (value: Buffer | number | null) => {
    if (value === null || value === undefined) return true;
    if (Buffer.isBuffer(value)) return value[0] === 1;
    return value === 1;
  },
  to: (value: boolean) => (value ? 1 : 0),
};

@Entity('projects')
@Index('IDX_PROJECT_USER', ['userId'])
@Index('UQ_PROJECT_NAME_USER', ['projectName', 'userId'], { unique: true })
export class Project {
  @PrimaryGeneratedColumn({ name: 'ProjectID' })
  projectId: number;

  @Column({ name: 'ProjectName', length: 250 })
  projectName: string;

  @Column({ name: 'ProjectLogo', length: 250, nullable: true })
  projectLogo?: string;

  @Column({ name: 'ProjectStartDate', type: 'datetime' })
  projectStartDate: Date;

  @Column({ name: 'ProjectEndDate', type: 'datetime', nullable: true })
  projectEndDate?: Date;

  @Column({ name: 'ProjectDetail', length: 500 })
  projectDetail: string;

  @Column({ name: 'Description', length: 500 })
  description: string;

  @Column({ name: 'UserID' })
  userId: number;

  @CreateDateColumn({ name: 'Created', type: 'datetime' })
  created: Date;

  @UpdateDateColumn({ name: 'Modified', type: 'datetime' })
  modified: Date;

  @Column({
    name: 'IsActive',
    type: 'bit',
    default: 1,
    width: 1,
    transformer: bitTransformer,
  })
  isActive: boolean;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'UserID' })
  user: User;
}

import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ValueTransformer,
  Index,
  ManyToOne,
  JoinTable,
  JoinColumn,
} from 'typeorm';

export const bitTransformer: ValueTransformer = {
  from: (value: Buffer | number) => {
    if (!value) return false;
    if (Buffer.isBuffer(value)) return value[0] === 1;
    return value === 1;
  },
  to: (value: boolean) => (value ? 1 : 0),
};

@Entity('peoples')
@Index(['email'], { unique: true })
@Index(['mobileNo'], { unique: true })
@Index(['userId', 'peopleCode'], { unique: true })
export class People {
  @PrimaryGeneratedColumn({ name: 'PeopleID' })
  peopleId: number;

  @Column({ name: 'PeopleCode', length: 50 })
  peopleCode: string;

  @Column({ name: 'Password', length: 50 })
  password: string;

  @Column({ name: 'PeopleName', length: 250 })
  peopleName: string;

  @Column({ name: 'Email', length: 150 })
  email: string;

  @Column({ name: 'MobileNo', length: 50 })
  mobileNo: string;

  @Column({ name: 'Description', length: 500, nullable: true })
  description: string;

  @Column({ name: 'UserID' })
  userId: number;

  @Column({
    name: 'IsActive',
    type: 'bit',
    width: 1,
    transformer: bitTransformer,
    default: true,
  })
  isActive: boolean;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'UserID' })
  user: User;

  @CreateDateColumn({ name: 'Created', type: 'datetime' })
  created: Date;

  @UpdateDateColumn({ name: 'Modified', type: 'datetime' })
  modified: Date;
}

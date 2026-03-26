import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  Index,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ name: 'UserID' })
  userId: number;

  @Index()
  @Column({ name: 'UserName', length: 150 })
  userName: string;

  @Index()
  @Column({ name: 'EmailAddress', length: 255 })
  emailAddress: string;

  @Column({ name: 'password', length: 255, select: false })
  password: string;

  @Index()
  @Column({ name: 'MobileNo', length: 20 })
  mobileNo: string;

  @Column({ name: 'ProfileImage', length: 500, nullable: true })
  profileImage?: string;

  @CreateDateColumn({ name: 'Created', type: 'datetime' })
  created: Date;

  @UpdateDateColumn({ name: 'Modified', type: 'datetime' })
  modified: Date;
}

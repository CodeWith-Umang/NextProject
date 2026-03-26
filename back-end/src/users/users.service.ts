import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { deleteFile } from 'src/common/utils/file-path.util';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  // Create new user
  async create(createUserDto: CreateUserDto) {
    // check if email, username or mobile already exists
    const existingUser = await this.userRepo.findOne({
      where: [
        { emailAddress: createUserDto.emailAddress },
        { userName: createUserDto.userName },
        { mobileNo: createUserDto.mobileNo },
      ],
    });

    if (existingUser) {
      throw new BadRequestException(
        'Email, username or mobile number already exists',
      );
    }

    // hash password before saving
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = this.userRepo.create({
      ...createUserDto,
      password: hashedPassword,
    });

    return await this.userRepo.save(user);
  }

  // Get all users with pagination
  async findAll(page = 1, limit = 10) {
    // simple pagination logic
    const skip = (page - 1) * limit;

    const [users, total] = await this.userRepo.findAndCount({
      skip,
      take: limit,
      order: { userId: 'DESC' },
    });

    return {
      total,
      page,
      limit,
      data: users,
    };
  }

  // Get single user by id
  async findOne(id: number) {
    const user = await this.userRepo.findOne({
      where: { userId: id },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  // Update user
  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    const hasChanges =
      (updateUserDto.userName && updateUserDto.userName !== user.userName) ||
      (updateUserDto.emailAddress && updateUserDto.emailAddress !== user.emailAddress) ||
      (updateUserDto.mobileNo && updateUserDto.mobileNo !== user.mobileNo) ||
      !!updateUserDto.profileImage;

    if (!hasChanges) {
      throw new BadRequestException('No changes detected.');
    }

    // check duplicate only if fields are being updated
    if (
      updateUserDto.emailAddress ||
      updateUserDto.userName ||
      updateUserDto.mobileNo
    ) {
      const duplicateUser = await this.userRepo.findOne({
        where: [
          { emailAddress: updateUserDto.emailAddress },
          { userName: updateUserDto.userName },
          { mobileNo: updateUserDto.mobileNo },
        ],
      });

      if (duplicateUser && duplicateUser.userId !== id) {
        throw new BadRequestException(
          'Email, username or mobile number already exists',
        );
      }
    }

    if (updateUserDto.profileImage && user.profileImage) {
      deleteFile(user.profileImage);
    }

    // assign new values to existing entity
    Object.assign(user, updateUserDto);

    return await this.userRepo.save(user);
  }

  // Delete user
  async remove(id: number) {
    const user = await this.findOne(id);

    // delete profile image if exists
    if (user.profileImage) {
      deleteFile(user.profileImage);
    }

    await this.userRepo.remove(user);

    return { message: 'User deleted successfully' };
  }

  // Used in AuthService to validate login
  async checkLogin(emailAddress: string) {
    return await this.userRepo.findOne({
      where: { emailAddress: emailAddress.trim().toLowerCase() },
      select: ['userId', 'emailAddress', 'password'],
    });
  }

  // Change user password
  async changePassword(id: number, changePasswordDto: import('./dto/change-password.dto').ChangePasswordDto) {
    const user = await this.userRepo.findOne({
      where: { userId: id },
      select: ['userId', 'password'], // load password for comparison
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const { oldPassword, newPassword } = changePasswordDto;

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      throw new BadRequestException('Incorrect old password');
    }

    user.password = await bcrypt.hash(newPassword, 10);

    await this.userRepo.save(user);

    return { message: 'Password updated successfully' };
  }
}

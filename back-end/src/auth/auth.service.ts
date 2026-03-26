import { Injectable, Post, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
    const user = await this.userService.checkLogin(username);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid Password');
    }

    return user;
  }

  async login(user: any) {
    const token = this.jwtService.sign({
      id: user.token.userId,
      username: user.token.emailAddress,

    });

    return {
      access_token: token, // <-- rename to access_token
    };
  }
}

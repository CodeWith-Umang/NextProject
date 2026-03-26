import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from './auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super();
  }

  async validate(username: string, password: string) {
    const data = await this.authService.validateUser(username, password);

    if (data) {
      console.log(process.env.PORT);
      return {
        error: false,
        token: data,
      };
    } else {
      throw new UnauthorizedException();
    }
  }
}

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
// import { EventEmitter2 } from '@nestjs/event-emitter';
import { UserService } from '../user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    // private eventEmitter: EventEmitter2,
  ) {}

  async signup(createUserDto: CreateUserDto) {
    const user = await this.userService.create(createUserDto);

    // this.eventEmitter.emit('user.signedUp', { email: user.email });

    return this.signToken(user._id.toString(), user.email);
  }

  async login(loginData:LoginDto) {
    const user = await this.userService.findByEmail(loginData.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const match = await bcrypt.compare(loginData.password, user.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    return this.signToken(user._id.toString(), user.email);
  }

  private async signToken(userId: string, email: string) {
    const payload = { sub: userId, email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}

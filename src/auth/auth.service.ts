import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

// Replace with your real service or repository
interface UserRecord { id: string; email: string; passwordHash: string; }
interface UsersServiceLike {
  findByEmail(email: string): Promise<UserRecord | null>;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly jwt: JwtService,
    private readonly cfg: ConfigService,
    // inject your actual UsersService here
    // private readonly users: UsersService,
  ) {}

  // TEMP example: plug your UsersService in here
  private users: UsersServiceLike = {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    async findByEmail(email: string) { return null; }, // TODO: implement
  };

  // auth.service.ts (TEMP TEST ONLY)
async validateUser(email: string, password: string) {
  // Accept a single known user/password to test the pipeline
  const TEST_EMAIL = 'test@example.com';
  const TEST_PASSWORD = 'password123';

  if (email !== TEST_EMAIL || password !== TEST_PASSWORD) {
    throw new UnauthorizedException('Invalid credentials');
  }
  // mimic your DB record shape
  return { id: '11111111-1111-1111-1111-111111111111', email: TEST_EMAIL };
}

  signAccessToken(userId: string, email: string) {
    return this.jwt.sign(
      { sub: userId, email },
      {
        secret: this.cfg.get<string>('JWT_SECRET'),
        expiresIn: this.cfg.get<string>('JWT_EXPIRES') || '15m',
      },
    );
  }

  async signin(email: string, password: string) {
    const user = await this.validateUser(email, password);
    const accessToken = this.signAccessToken(user.id, user.email);
    return { accessToken };
  }
}

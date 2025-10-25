import { Body, Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto';
import { JwtGuard } from './guard';
import { GetUser } from './decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @HttpCode(200)
  @Post('signin')
  signin(@Body() dto: SignInDto) {
    return this.auth.signin(dto.email, dto.password);
  }

  // simple protected route to verify JWT works
  @UseGuards(JwtGuard)
  @Get('me')
  me(@GetUser() user: any) {
    return user;
  }
}

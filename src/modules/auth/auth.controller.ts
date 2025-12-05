import {
  Body,
  Controller,
  Post
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthFactoryService } from './factory';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authFactoryService: AuthFactoryService,
  ) {}

  @Post('register')
  //@UseFilters(HttpExceptionFilter)
  async create(@Body() registerDTO: RegisterDto) {
    const customer = await this.authFactoryService.createCustomer(registerDTO);
    const createdCustomer = await this.authService.register(customer);
    return{
      message: 'Customer registered successfully',
      success: true,
      data: createdCustomer
    }
  }

  @Post('login')
  async login(@Body() loginDTO: LoginDto) {
    const accessToken = await this.authService.login(loginDTO);
    return {
      message: 'Login successful',
      success: true,
      data: {accessToken},
    };
  }
}

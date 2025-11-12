import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { AuthFactoryService } from './factory';
import { success } from 'zod';

@Controller('auth')
// @UseFilters(HttpExceptionFilter)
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
}

import { generateOTP } from '@common/helpers';
import { RegisterDto } from '../dto/register.dto';
import { Customer } from '../entities/auth.entity';
import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthFactoryService {
  async createCustomer(registerDTO: RegisterDto) {
    const customer = new Customer();
    customer.userName = registerDTO.userName;
    customer.email = registerDTO.email;
    customer.password = await bcrypt.hash(registerDTO.password, 10);
    customer.phone = registerDTO.phone;
    customer.otp = generateOTP();
    customer.otpExpiry = new Date( Date.now() + 5 * 60 * 1000);
    customer.dob = registerDTO.dob;
    customer.isVerified = false;
    return customer;
  }
}

import { sendMail } from '@common/helpers';
import { CustomerRepository } from '@models/index';
import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { Customer } from './entities/auth.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly customerRepository: CustomerRepository,
    private readonly jwtService: JwtService,
  ) {}
  async register(customer: Customer) {
    const customerExist = await this.customerRepository.getOne({
      email: customer.email,
    });
    if (customerExist) {
      throw new ConflictException('Customer already exists');
    }
    const createdCustomer = await this.customerRepository.create(customer);
    await sendMail({
      to: customer.email,
      subject: 'Verify your email',
      html: `<p>Your OTP is ${customer.otp}. It will expire in 5 minutes.</p>`,
    });

    const { password, otp, otpExpiry, ...customerObj } = JSON.parse(
      JSON.stringify(createdCustomer),
    );

    return customerObj as Customer;
  }

  async login(loginDTO: LoginDto) {
    const customerExist = await this.customerRepository.getOne({
      email: loginDTO.email,
    });

    const matched = await bcrypt.compare(
      loginDTO.password,
      customerExist?.password || 'fkew.f', // If the value exists, take it, if not, don't throw error and go to the next line.
    );

    if (!customerExist) throw new UnauthorizedException('invalid credentials');
    if (!matched) throw new UnauthorizedException('invalid credentials');

    const accessToken = await this.jwtService.sign(
      { _id: customerExist._id, email: customerExist.email, role: 'customer' },
      {secret: this.configService.get('access').jwt_secret, expiresIn: '1d' },
    );

    return accessToken
  }
}

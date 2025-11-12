import { CustomerRepository } from '@models/index';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Customer } from './entities/auth.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly customerRepository: CustomerRepository,
  ) {}
  async register(customer: Customer) {
    const customerExist = await this.customerRepository.getOne({email:customer.email});
    if (customerExist) {
      throw new Error('Customer already exists');
    };
    const createdCustomer = await this.customerRepository.create(customer);
    const {password, otp, otpExpiry, ...customerObj} = JSON.parse(JSON.stringify(createdCustomer));
    
    return customerObj as Customer;
  }
}

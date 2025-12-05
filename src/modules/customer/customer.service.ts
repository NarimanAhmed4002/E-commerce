import { Injectable } from '@nestjs/common';

@Injectable()
export class CustomerService {
  async getProfile(user:any) {
    return user;
  }
}

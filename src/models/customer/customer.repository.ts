import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { AbstractRepository } from '@models/abstract.repository';
import { Customer } from './customer.schema';

@Injectable()
export class CustomerRepository extends AbstractRepository<Customer> {
  constructor(@InjectModel(Customer.name) private readonly customerModel: Model<Customer>) {
    super(customerModel);
  }
}

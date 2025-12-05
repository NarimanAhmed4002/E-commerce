import { AuthGuard, RolesGuard } from '@common/guards';
import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { Public, Roles } from '@common/decorators';

@Controller('customer')
@UseGuards(AuthGuard, RolesGuard)
@Roles(['Admin'])   
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}
  @Get()
  @Public()
  async getProfile(@Request() req:any) {
    return {message:"done", success:true, data: {user:req.user}};
  }
}

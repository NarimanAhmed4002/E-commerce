import { PUBLIC, ROLES } from '@common/decorators';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const roles = await this.reflector.get(ROLES, context.getHandler());
    console.log({roles});
    
    const publicValue = this.reflector.get(PUBLIC , context.getHandler())
    if(publicValue) return true;
    
    if (!roles.includes(request.user.role))
      throw new UnauthorizedException('Not allowed!');
    return true;
  }
}
 
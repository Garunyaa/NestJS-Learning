import { Controller, Get } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('admin')
export class AdminController {
    @Get()
    @Roles('admin')
    getAdmin() {
        return { message: 'Admin route' };
    }
}
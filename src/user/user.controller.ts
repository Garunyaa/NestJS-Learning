import { Controller, Get, Param } from '@nestjs/common';
import { ParseIntPipe } from '../common/pipes/parse.pipe';

@Controller('user')
export class UserController {
    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id: number) {
        return { userId: id };
    }
}
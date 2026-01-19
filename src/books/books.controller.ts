import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Post()
    @Roles('admin')
    async create(@Body() createBookDto: CreateBookDto) {
        const book = await this.booksService.create(createBookDto);

        return {
            message: 'Book created successfully',
            book
        };
    }

    @Get()
    @Roles('admin', 'user')
    async findAll() {
        const books = await this.booksService.findAll();
        return {
            message: 'Books retrieved successfully',
            books
        };
    }

    @Get(':id')
    @Roles('admin', 'user')
    async findOne(@Param('id') id: string) {
        const book = await this.booksService.findOne(id);
        return {
            message: 'Book retrieved successfully',
            book
        };
    }

    @Patch(':id')
    @Roles('admin')
    async update(
        @Param('id') id: string,
        @Body() updateBookDto: UpdateBookDto,
    ) {
        const book = await this.booksService.update(id, updateBookDto);

        return {
            message: 'Book updated successfully',
            book
        };
    }

    @Delete(':id')
    @Roles('admin')
    async remove(@Param('id') id: string) {
        const book = await this.booksService.remove(id);
        return {
            message: 'Book deleted successfully',
            book
        };
    }
}
import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new book' })
    @ApiResponse({ status: 200, description: 'Book created successfully' })
    @Roles('admin')
    async create(@Body() createBookDto: CreateBookDto) {
        const book = await this.booksService.create(createBookDto);

        return {
            message: 'Book created successfully',
            book
        };
    }

    @Get()
    @ApiOperation({ summary: 'Retrieve all books' })
    @ApiResponse({ status: 200, description: 'Books retrieved successfully' })
    @Roles('admin', 'user')
    async findAll() {
        const books = await this.booksService.findAll();
        return {
            message: 'Books retrieved successfully',
            books
        };
    }

    @Get(':id')
    @ApiOperation({ summary: 'Retrieve a book by ID' })
    @ApiParam({ name: 'id', type: 'string', description: 'The ID of the book to retrieve' })
    @ApiResponse({ status: 200, description: 'Book retrieved successfully' })
    @ApiResponse({ status: 400, description: 'Book not found' })
    @Roles('admin', 'user')
    async findOne(@Param('id') id: string) {
        const book = await this.booksService.findOne(id);
        return {
            message: 'Book retrieved successfully',
            book
        };
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a book by ID' })
    @ApiParam({ name: 'id', type: 'string', description: 'The ID of the book to update' })
    @ApiResponse({ status: 200, description: 'Book updated successfully' })
    @ApiResponse({ status: 400, description: 'Book not found' })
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
    @ApiOperation({ summary: 'Delete a book by ID' })
    @ApiParam({ name: 'id', type: 'string', description: 'The ID of the book to delete' })
    @ApiResponse({ status: 200, description: 'Book deleted successfully' })
    @ApiResponse({ status: 400, description: 'Book not found' })
    @Roles('admin')
    async remove(@Param('id') id: string) {
        const book = await this.booksService.remove(id);
        return {
            message: 'Book deleted successfully',
            book
        };
    }
}
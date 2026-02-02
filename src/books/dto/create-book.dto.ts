import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateBookDto {
    @ApiProperty({ example: 'The Great Gatsby', description: 'Title of the book' })
    @IsString()
    title: string;

    @ApiProperty({ example: 'F. Scott Fitzgerald', description: 'Author of the book' })
    @IsString()
    author: string;

    @ApiProperty({ example: 1925, description: 'Year the book was published' })
    @IsOptional()
    @IsNumber()
    publishedYear?: number;
}
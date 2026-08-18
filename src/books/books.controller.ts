import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getBooks(@Query('category') category?: string) {
    return this.booksService.getAllBooks(category);
  }

  @Get(':id')
  getBookById(@Param('id') id: string) {
    return this.booksService.getBookById(Number(id));
  }

  @Post()
  createBook(@Body() createBookDto: CreateBookDto) {
    return this.booksService.createBook(createBookDto);
  }
  @Put(':id')
  updateBook(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.updateBook(Number(id), updateBookDto);
  }
  @Delete(':id')
  deleteBookById(@Param('id') id: string) {
    return this.booksService.deleteBookById(Number(id));
  }
  @Get()
  getAllBooksByCategory() {
    return this.booksService.getAllBooks();
  }
}

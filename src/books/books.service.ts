import { Injectable } from '@nestjs/common';
import { Book } from './book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '9780132350884',
      category: 'Programming',
      available: true,
    },
    {
      id: 2,
      title: 'Python Crash Course',
      author: 'Eric Matthes',
      isbn: '9781593279288',
      category: 'Programming',
      available: true,
    },
    {
      id: 3,
      title: 'Database System Concepts',
      author: 'Abraham Silberschatz',
      isbn: '9780078022159',
      category: 'Database',
      available: false,
    },
    {
      id: 4,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      isbn: '9780262046305',
      category: 'Algorithms',
      available: true,
    },
    {
      id: 5,
      title: 'The Pragmatic Programmer',
      author: 'David Thomas',
      isbn: '9780135957059',
      category: 'Programming',
      available: false,
    },
  ];

  getAllBooks(category?: string): Book[] {
    return this.books.filter((book) => {
      if (category && book.category !== category) {
        return false;
      }

      return true;
    });
  }

  getBookById(id: number): Book | undefined {
    return this.books.find((book) => book.id === id);
  }
  createBook(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.books.length + 1,
      ...createBookDto,
    };

    this.books.push(newBook);

    return newBook;
  }
  updateBook(id: number, updateBookDto: UpdateBookDto): Book | undefined {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      return undefined;
    }

    Object.assign(book, updateBookDto);

    return book;
  }
  deleteBookById(id: number): string {
    const bookIndex = this.books.findIndex((book) => book.id === id);

    if (bookIndex === -1) {
      return 'failed to delete';
    }

    this.books.splice(bookIndex, 1);

    return 'successfully deleted';
  }
}

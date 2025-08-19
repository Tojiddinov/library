import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { ReturnBookDto } from './dto/return-book.dto';

@Injectable()
export class BorrowService {
  private readonly logger = new Logger(BorrowService.name);

  constructor(private prisma: PrismaService) {}

  async borrowBook(createBorrowDto: CreateBorrowDto) {
    const { userId, bookId } = createBorrowDto;

    // Check if user exists
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    // Check if book exists
    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
    });
    if (!book) {
      throw new NotFoundException(`Book with ID ${bookId} not found`);
    }

    // Check if book is available
    if (!book.isAvailable) {
      throw new BadRequestException('Book is not available for borrowing');
    }

    // Check if user already borrowed this book and hasn't returned it
    const existingBorrow = await this.prisma.borrow.findFirst({
      where: {
        userId,
        bookId,
        returnDate: null,
      },
    });

    if (existingBorrow) {
      throw new BadRequestException('User has already borrowed this book');
    }

    // Create borrow record and update book availability
    const result = await this.prisma.$transaction(async (tx) => {
      // Create borrow record
      const borrow = await tx.borrow.create({
        data: {
          userId,
          bookId,
        },
        include: {
          user: true,
          book: true,
        },
      });

      // Update book availability
      await tx.book.update({
        where: { id: bookId },
        data: { isAvailable: false },
      });

      return borrow;
    });

    this.logger.log(
      `Book "${result.book.title}" borrowed by ${result.user.name} (Borrow ID: ${result.id})`,
    );

    return result;
  }

  async returnBook(returnBookDto: ReturnBookDto) {
    const { borrowId } = returnBookDto;

    // Find the borrow record
    const borrow = await this.prisma.borrow.findUnique({
      where: { id: borrowId },
      include: {
        user: true,
        book: true,
      },
    });

    if (!borrow) {
      throw new NotFoundException(`Borrow record with ID ${borrowId} not found`);
    }

    // Check if book is already returned
    if (borrow.returnDate) {
      throw new BadRequestException('Book has already been returned');
    }

    // Update borrow record and book availability
    const result = await this.prisma.$transaction(async (tx) => {
      // Update borrow record with return date
      const updatedBorrow = await tx.borrow.update({
        where: { id: borrowId },
        data: { returnDate: new Date() },
        include: {
          user: true,
          book: true,
        },
      });

      // Update book availability
      await tx.book.update({
        where: { id: borrow.bookId },
        data: { isAvailable: true },
      });

      return updatedBorrow;
    });

    this.logger.log(
      `Book "${result.book.title}" returned by ${result.user.name} (Borrow ID: ${result.id})`,
    );

    return result;
  }

  async getBorrowedBooks() {
    return this.prisma.borrow.findMany({
      where: {
        returnDate: null, // Only currently borrowed books
      },
      include: {
        user: true,
        book: true,
      },
      orderBy: {
        borrowDate: 'desc',
      },
    });
  }

  async getAllBorrows() {
    return this.prisma.borrow.findMany({
      include: {
        user: true,
        book: true,
      },
      orderBy: {
        borrowDate: 'desc',
      },
    });
  }
}

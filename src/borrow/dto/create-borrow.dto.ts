import { IsInt, IsPositive } from 'class-validator';

export class CreateBorrowDto {
  @IsInt()
  @IsPositive()
  userId: number;

  @IsInt()
  @IsPositive()
  bookId: number;
}

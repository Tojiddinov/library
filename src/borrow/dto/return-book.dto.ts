import { IsInt, IsPositive } from 'class-validator';

export class ReturnBookDto {
  @IsInt()
  @IsPositive()
  borrowId: number;
}

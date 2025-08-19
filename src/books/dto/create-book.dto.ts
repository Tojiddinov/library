import { IsString, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsInt()
  @Min(1000)
  publishedYear: number;

  @IsString()
  genre: string;

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean = true;
}

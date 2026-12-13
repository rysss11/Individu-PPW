import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class GenerateItineraryDto {
  @IsString({ message: 'Destinasi harus berupa teks' })
  @MinLength(2, { message: 'Destinasi minimal 2 karakter' })
  @MaxLength(150, { message: 'Destinasi maksimal 150 karakter' })
  destination: string;

  @Type(() => Number)
  @IsInt({ message: 'Durasi hari harus berupa angka bulat' })
  @Min(1, { message: 'Durasi minimal 1 hari' })
  @Max(7, { message: 'Durasi maksimal 7 hari' })
  days: number;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  style?: string;
}

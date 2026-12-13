import { IsString, MaxLength, MinLength } from 'class-validator';

export class GenerateTipsDto {
  @IsString({ message: 'Topik atau destinasi harus berupa teks' })
  @MinLength(2, { message: 'Topik minimal 2 karakter' })
  @MaxLength(150, { message: 'Topik maksimal 150 karakter' })
  topic: string;
}

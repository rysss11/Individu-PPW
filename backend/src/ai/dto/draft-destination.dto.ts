import { IsString, MaxLength, MinLength } from 'class-validator';

export class DraftDestinationDto {
  @IsString({ message: 'Prompt harus berupa teks' })
  @MinLength(5, { message: 'Prompt minimal 5 karakter' })
  @MaxLength(500, { message: 'Prompt maksimal 500 karakter' })
  prompt: string;
}

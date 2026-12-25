import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class DraftPostDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Catatan harus berupa teks' })
  @MinLength(20, { message: 'Catatan minimal 20 karakter' })
  @MaxLength(2000, { message: 'Catatan maksimal 2000 karakter' })
  catatan!: string;
}
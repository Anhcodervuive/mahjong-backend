import { Type } from 'class-transformer';
import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class ValidatePromoCodeDto {
  @IsString()
  @MaxLength(50)
  code: string;

  @Type(() => Number)
  @IsInt()
  sessionId: number;

  @Type(() => Number)
  @IsInt()
  @IsOptional()
  serviceOptionId?: number | null;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  participantCount: number;

  @IsEmail()
  contactEmail: string;
}

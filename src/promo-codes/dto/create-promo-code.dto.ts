import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { PromoDiscountType } from '@prisma/client';

export class CreatePromoCodeDto {
  @IsString()
  @MaxLength(50)
  code: string;

  @IsEnum(PromoDiscountType)
  discountType: PromoDiscountType;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  discountValue: number;

  @IsDateString()
  @IsOptional()
  expiresAt?: string | null;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

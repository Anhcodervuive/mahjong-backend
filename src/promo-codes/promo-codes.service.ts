import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus, Prisma, PromoDiscountType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { UpdatePromoCodeDto } from './dto/update-promo-code.dto';
import { ValidatePromoCodeDto } from './dto/validate-promo-code.dto';

@Injectable()
export class PromoCodesService {
  constructor(private readonly prisma: PrismaService) {}

  private normalizeCode(code: string) {
    return code.trim().toUpperCase();
  }

  private validateValue(type: PromoDiscountType, value: number) {
    if (value <= 0 || (type === PromoDiscountType.PERCENTAGE && value > 100)) {
      throw new BadRequestException(
        type === PromoDiscountType.PERCENTAGE
          ? 'Percentage discount must be between 0.01 and 100.'
          : 'Fixed discount must be greater than zero.',
      );
    }
  }

  async findAll() {
    const promoCodes = await this.prisma.promoCode.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
    });

    return Promise.all(
      promoCodes.map(async (promoCode) => ({
        ...promoCode,
        usageCount: await this.prisma.booking.count({
          where: { promoCodeId: promoCode.id, status: BookingStatus.SUCCESS },
        }),
      })),
    );
  }

  async create(dto: CreatePromoCodeDto) {
    const code = this.normalizeCode(dto.code);
    if (!code) throw new BadRequestException('Promo code is required.');
    this.validateValue(dto.discountType, dto.discountValue);

    const existing = await this.prisma.promoCode.findUnique({
      where: { code },
    });
    if (existing)
      throw new ConflictException('This promo code already exists.');

    return this.prisma.promoCode.create({
      data: {
        code,
        discountType: dto.discountType,
        discountValue: new Prisma.Decimal(dto.discountValue),
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : null,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async update(id: number, dto: UpdatePromoCodeDto) {
    const current = await this.prisma.promoCode.findFirst({
      where: { id, isDeleted: false },
    });
    if (!current) throw new NotFoundException('Promo code not found.');

    const code =
      dto.code === undefined ? current.code : this.normalizeCode(dto.code);
    const discountType = dto.discountType ?? current.discountType;
    const discountValue = dto.discountValue ?? Number(current.discountValue);
    if (!code) throw new BadRequestException('Promo code is required.');
    this.validateValue(discountType, discountValue);

    const duplicate = await this.prisma.promoCode.findFirst({
      where: { code, id: { not: id } },
    });
    if (duplicate)
      throw new ConflictException('This promo code already exists.');

    return this.prisma.promoCode.update({
      where: { id },
      data: {
        code,
        discountType,
        discountValue: new Prisma.Decimal(discountValue),
        expiresAt:
          dto.expiresAt === undefined
            ? current.expiresAt
            : dto.expiresAt
              ? new Date(dto.expiresAt)
              : null,
        isActive: dto.isActive ?? current.isActive,
      },
    });
  }

  async remove(id: number) {
    const current = await this.prisma.promoCode.findFirst({
      where: { id, isDeleted: false },
    });
    if (!current) throw new NotFoundException('Promo code not found.');
    return this.prisma.promoCode.update({
      where: { id },
      data: { isDeleted: true, isActive: false },
    });
  }

  async validateAndCalculate(dto: ValidatePromoCodeDto) {
    const code = this.normalizeCode(dto.code);
    const promoCode = await this.prisma.promoCode.findFirst({
      where: { code, isActive: true, isDeleted: false },
    });
    if (!promoCode)
      throw new BadRequestException('Promo code is invalid or inactive.');
    if (promoCode.expiresAt && promoCode.expiresAt.getTime() < Date.now()) {
      throw new BadRequestException('Promo code has expired.');
    }

    const session = await this.prisma.session.findUnique({
      where: { id: dto.sessionId },
    });
    if (!session || session.isDeleted)
      throw new NotFoundException('Session not found.');
    if (session.type !== 'TRAINING') {
      throw new BadRequestException(
        'This promo code is valid for training sessions only.',
      );
    }

    const contactEmail = dto.contactEmail.trim().toLowerCase();
    const recentPendingCutoff = new Date(Date.now() - 15 * 60 * 1000);
    const priorUse = await this.prisma.booking.findFirst({
      where: {
        promoCodeId: promoCode.id,
        contactEmail,
        OR: [
          { status: BookingStatus.SUCCESS },
          {
            status: BookingStatus.PENDING,
            createdAt: { gte: recentPendingCutoff },
          },
        ],
      },
    });
    if (priorUse)
      throw new BadRequestException(
        'This promo code has already been used with this email address.',
      );

    const serviceOption = dto.serviceOptionId
      ? await this.prisma.serviceOption.findUnique({
          where: { id: dto.serviceOptionId },
        })
      : null;
    const baseSubtotal = Number(session.pricePerPerson) * dto.participantCount;
    const addOnSubtotal =
      (serviceOption ? Number(serviceOption.price) : 0) * dto.participantCount;
    const discountValue = Number(promoCode.discountValue);
    const discountAmount = Math.min(
      baseSubtotal,
      promoCode.discountType === PromoDiscountType.PERCENTAGE
        ? baseSubtotal * (discountValue / 100)
        : discountValue,
    );
    const originalTotal = baseSubtotal + addOnSubtotal;
    const totalAmount = Math.max(0, originalTotal - discountAmount);

    return {
      promoCodeId: promoCode.id,
      code: promoCode.code,
      discountType: promoCode.discountType,
      discountValue,
      baseSubtotal,
      addOnSubtotal,
      originalTotal,
      discountAmount: Math.round(discountAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      expiresAt: promoCode.expiresAt,
    };
  }
}

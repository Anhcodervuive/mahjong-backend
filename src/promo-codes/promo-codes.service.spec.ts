import { BadRequestException } from '@nestjs/common';
import { BookingStatus, Prisma, PromoDiscountType } from '@prisma/client';
import { PromoCodesService } from './promo-codes.service';

describe('PromoCodesService', () => {
  const prisma = {
    promoCode: { findFirst: jest.fn() },
    session: { findUnique: jest.fn() },
    booking: { findFirst: jest.fn() },
    serviceOption: { findUnique: jest.fn() },
  };
  const service = new PromoCodesService(prisma as any);

  beforeEach(() => {
    jest.clearAllMocks();
    prisma.promoCode.findFirst.mockResolvedValue({
      id: 7,
      code: 'TRAIN25',
      discountType: PromoDiscountType.PERCENTAGE,
      discountValue: new Prisma.Decimal(25),
      expiresAt: new Date(Date.now() + 86_400_000),
    });
    prisma.session.findUnique.mockResolvedValue({
      id: 3,
      type: 'TRAINING',
      isDeleted: false,
      pricePerPerson: new Prisma.Decimal(100),
    });
    prisma.booking.findFirst.mockResolvedValue(null);
    prisma.serviceOption.findUnique.mockResolvedValue({
      id: 4,
      price: new Prisma.Decimal(20),
    });
  });

  it('discounts the training fee but not add-ons', async () => {
    const result = await service.validateAndCalculate({
      code: ' train25 ',
      sessionId: 3,
      serviceOptionId: 4,
      participantCount: 2,
      contactEmail: 'PLAYER@EXAMPLE.COM',
    });

    expect(result).toMatchObject({
      code: 'TRAIN25',
      baseSubtotal: 200,
      addOnSubtotal: 40,
      originalTotal: 240,
      discountAmount: 50,
      totalAmount: 190,
    });
    expect(prisma.booking.findFirst).toHaveBeenCalledWith({
      where: expect.objectContaining({
        promoCodeId: 7,
        contactEmail: 'player@example.com',
      }),
    });
  });

  it('rejects reuse by the same email', async () => {
    prisma.booking.findFirst.mockResolvedValue({
      id: 12,
      status: BookingStatus.SUCCESS,
    });

    await expect(
      service.validateAndCalculate({
        code: 'TRAIN25',
        sessionId: 3,
        participantCount: 1,
        contactEmail: 'player@example.com',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('allows reuse when the previous payment is still pending', async () => {
    prisma.booking.findFirst.mockResolvedValue(null);

    await service.validateAndCalculate({
      code: 'TRAIN25',
      sessionId: 3,
      participantCount: 1,
      contactEmail: 'player@example.com',
    });

    expect(prisma.booking.findFirst).toHaveBeenCalledWith({
      where: {
        promoCodeId: 7,
        contactEmail: 'player@example.com',
        status: BookingStatus.SUCCESS,
      },
    });
  });
});

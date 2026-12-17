import * as bcrypt from 'bcrypt';
import { EmailService } from '../email/email.service';
import { PrismaService } from '../prisma/prisma.service';
import { CalculatorLeadsService } from './calculator-leads.service';

jest.mock('bcrypt', () => ({ hash: jest.fn() }));

describe('CalculatorLeadsService', () => {
  afterEach(() => jest.clearAllMocks());

  it('creates a user and emails credentials for a new email', async () => {
    jest.mocked(bcrypt.hash).mockResolvedValue('hashed-password' as never);
    const findFirst = jest.fn().mockResolvedValue(null);
    const create = jest.fn().mockResolvedValue({ id: 42 });
    const sendCalculatorAccountEmail = jest.fn().mockResolvedValue(undefined);
    const service = new CalculatorLeadsService(
      { user: { findFirst, create } } as unknown as PrismaService,
      { sendCalculatorAccountEmail } as unknown as EmailService,
    );

    await expect(
      service.create({
        fullName: '  Jane Player  ',
        email: '  JANE@EXAMPLE.COM ',
        contactNumber: ' +971 50 123 4567 ',
        calculator: 'taiwanese',
      }),
    ).resolves.toEqual({ success: true });

    expect(findFirst).toHaveBeenCalledWith({
      where: {
        email: { equals: 'jane@example.com', mode: 'insensitive' },
      },
      select: { id: true },
    });
    expect(create).toHaveBeenCalledWith({
      data: {
        name: 'Jane Player',
        email: 'jane@example.com',
        phone: '+971 50 123 4567',
        password: 'hashed-password',
      },
    });
    expect(sendCalculatorAccountEmail).toHaveBeenCalledWith(
      'jane@example.com',
      'Jane Player',
      expect.any(String),
    );
  });

  it('allows an existing user without creating an account or sending email', async () => {
    const create = jest.fn();
    const sendCalculatorAccountEmail = jest.fn();
    const service = new CalculatorLeadsService(
      {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 7 }), create },
      } as unknown as PrismaService,
      { sendCalculatorAccountEmail } as unknown as EmailService,
    );

    await expect(
      service.create({
        fullName: 'Jane Player',
        email: 'JANE@EXAMPLE.COM',
        contactNumber: '+971 50 123 4567',
        calculator: 'taiwanese',
      }),
    ).resolves.toEqual({ success: true });

    expect(create).not.toHaveBeenCalled();
    expect(sendCalculatorAccountEmail).not.toHaveBeenCalled();
  });

  it('allows access when another request creates the same user first', async () => {
    jest.mocked(bcrypt.hash).mockResolvedValue('hashed-password' as never);
    const sendCalculatorAccountEmail = jest.fn();
    const service = new CalculatorLeadsService(
      {
        user: {
          findFirst: jest.fn().mockResolvedValue(null),
          create: jest.fn().mockRejectedValue({ code: 'P2002' }),
        },
      } as unknown as PrismaService,
      { sendCalculatorAccountEmail } as unknown as EmailService,
    );

    await expect(
      service.create({
        fullName: 'Jane Player',
        email: 'jane@example.com',
        contactNumber: '+971 50 123 4567',
        calculator: 'taiwanese',
      }),
    ).resolves.toEqual({ success: true });

    expect(sendCalculatorAccountEmail).not.toHaveBeenCalled();
  });
});

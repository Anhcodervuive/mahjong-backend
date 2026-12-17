import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { EmailService } from '../email/email.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCalculatorLeadDto } from './dto/create-calculator-lead.dto';

@Injectable()
export class CalculatorLeadsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly emailService: EmailService,
  ) {}

  async create(dto: CreateCalculatorLeadDto) {
    const fullName = dto.fullName.trim();
    const email = dto.email.trim().toLowerCase();
    const contactNumber = dto.contactNumber.trim();
    const existingUser = await this.prisma.user.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
      select: { id: true },
    });

    if (existingUser) return { success: true };

    const temporaryPassword = randomBytes(9).toString('base64url');
    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

    try {
      await this.prisma.user.create({
        data: {
          name: fullName,
          email,
          phone: contactNumber,
          password: hashedPassword,
        },
      });
    } catch (error) {
      // A concurrent request may have created the same unique email first.
      if ((error as { code?: string }).code === 'P2002') {
        return { success: true };
      }
      throw error;
    }

    await this.emailService.sendCalculatorAccountEmail(
      email,
      fullName,
      temporaryPassword,
    );

    return { success: true };
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCalculatorLeadDto } from './dto/create-calculator-lead.dto';

@Injectable()
export class CalculatorLeadsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCalculatorLeadDto) {
    const lead = await this.prisma.calculatorLead.create({
      data: {
        fullName: dto.fullName.trim(),
        email: dto.email.trim().toLowerCase(),
        contactNumber: dto.contactNumber.trim(),
        calculator: dto.calculator,
      },
      select: { id: true },
    });

    return { success: true, id: lead.id };
  }
}

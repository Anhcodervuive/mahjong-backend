import { PrismaService } from '../prisma/prisma.service';
import { CalculatorLeadsService } from './calculator-leads.service';

describe('CalculatorLeadsService', () => {
  it('normalizes and stores a Taiwanese calculator lead', async () => {
    const create = jest.fn().mockResolvedValue({ id: 42 });
    const service = new CalculatorLeadsService({ calculatorLead: { create } } as unknown as PrismaService);

    await expect(service.create({
      fullName: '  Jane Player  ',
      email: '  JANE@EXAMPLE.COM ',
      contactNumber: ' +971 50 123 4567 ',
      calculator: 'taiwanese',
    })).resolves.toEqual({ success: true, id: 42 });

    expect(create).toHaveBeenCalledWith({
      data: {
        fullName: 'Jane Player',
        email: 'jane@example.com',
        contactNumber: '+971 50 123 4567',
        calculator: 'taiwanese',
      },
      select: { id: true },
    });
  });
});

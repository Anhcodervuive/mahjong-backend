import { Module } from '@nestjs/common';
import { EmailModule } from '../email/email.module';
import { CalculatorLeadsController } from './calculator-leads.controller';
import { CalculatorLeadsService } from './calculator-leads.service';

@Module({
  imports: [EmailModule],
  controllers: [CalculatorLeadsController],
  providers: [CalculatorLeadsService],
})
export class CalculatorLeadsModule {}

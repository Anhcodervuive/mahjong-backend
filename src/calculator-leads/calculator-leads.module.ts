import { Module } from '@nestjs/common';
import { CalculatorLeadsController } from './calculator-leads.controller';
import { CalculatorLeadsService } from './calculator-leads.service';

@Module({
  controllers: [CalculatorLeadsController],
  providers: [CalculatorLeadsService],
})
export class CalculatorLeadsModule {}

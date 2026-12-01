import { Body, Controller, Post } from '@nestjs/common';
import { CalculatorLeadsService } from './calculator-leads.service';
import { CreateCalculatorLeadDto } from './dto/create-calculator-lead.dto';

@Controller('calculator-leads')
export class CalculatorLeadsController {
  constructor(private readonly calculatorLeadsService: CalculatorLeadsService) {}

  @Post()
  create(@Body() dto: CreateCalculatorLeadDto) {
    return this.calculatorLeadsService.create(dto);
  }
}

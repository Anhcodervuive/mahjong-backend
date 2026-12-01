import { IsEmail, IsIn, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

export class CreateCalculatorLeadDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  fullName: string;

  @IsEmail()
  @MaxLength(254)
  email: string;

  @IsString()
  @Matches(/^[+0-9][0-9\s().-]{6,29}$/, {
    message: 'contactNumber must be a valid contact number',
  })
  contactNumber: string;

  @IsIn(['taiwanese'])
  calculator: 'taiwanese';
}

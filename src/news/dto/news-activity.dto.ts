import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class NewsVisitorDto {
  @IsUUID('4')
  visitorId: string;
}

export class NewsActivityQueryDto {
  @IsOptional()
  @IsUUID('4')
  visitorId?: string;
}

export class SetNewsLikeDto extends NewsVisitorDto {
  @IsBoolean()
  liked: boolean;
}

export class AddNewsCommentDto extends NewsVisitorDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  body: string;
}

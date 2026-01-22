import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export enum GenerateType {
  TEXT = 'text',
  IMAGE = 'image',
  CODE = 'code',
}

export class GenerateDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  prompt: string;

  @IsEnum(GenerateType)
  @IsOptional()
  type?: GenerateType = GenerateType.TEXT;
}


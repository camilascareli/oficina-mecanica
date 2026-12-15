import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { StatusOS } from '@prisma/client';

export class UpdateOrdemServicoDto {
  @IsEnum(StatusOS)
  @IsOptional()
  status?: StatusOS;

  @IsString()
  @IsOptional()
  diagnosticoTecnico?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  prazoDias?: number;

  @IsString()
  @IsOptional()
  condicaoPagamento?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  desconto?: number;

  @IsString()
  @IsOptional()
  observacoes?: string;
}

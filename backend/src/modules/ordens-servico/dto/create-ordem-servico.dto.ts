import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { TipoItemOS } from '@prisma/client';

export class CreateOsItemDto {
  @IsEnum(TipoItemOS)
  tipo: TipoItemOS;

  @IsString()
  @IsNotEmpty({ message: 'A descrição do item é obrigatória' })
  descricao: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  quantidade?: number;

  @IsNumber()
  @Min(0)
  valorUnitario: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  custoUnitario?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  diasRetornoAviso?: number;
}

export class CreateOrdemServicoDto {
  @IsUUID()
  @IsNotEmpty({ message: 'O ID da unidade é obrigatório' })
  unidadeId: string;

  @IsUUID()
  @IsNotEmpty({ message: 'O ID do cliente é obrigatório' })
  clienteId: string;

  @IsUUID()
  @IsNotEmpty({ message: 'O ID do veículo é obrigatório' })
  veiculoId: string;

  @IsInt()
  @Min(0)
  kmEntrada: number;

  @IsString()
  @IsNotEmpty({ message: 'A queixa do cliente é obrigatória' })
  queixaCliente: string;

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

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOsItemDto)
  @IsOptional()
  itens?: CreateOsItemDto[];
}

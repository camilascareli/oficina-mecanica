import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateVeiculoDto {
  @IsUUID()
  @IsNotEmpty({ message: 'O ID do cliente é obrigatório' })
  clienteId: string;

  @IsString()
  @IsNotEmpty({ message: 'A placa do veículo é obrigatória' })
  placa: string;

  @IsString()
  @IsNotEmpty({ message: 'A marca é obrigatória' })
  marca: string;

  @IsString()
  @IsNotEmpty({ message: 'O modelo é obrigatório' })
  modelo: string;

  @IsInt()
  @IsOptional()
  ano?: number;

  @IsString()
  @IsOptional()
  cor?: string;

  @IsInt()
  @IsOptional()
  kmAtual?: number;
}
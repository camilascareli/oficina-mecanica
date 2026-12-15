import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateClienteDto {
  @IsUUID()
  @IsNotEmpty()
  unidadeId: string;

  @IsString()
  @IsNotEmpty({ message: 'O nome do cliente é obrigatório' })
  nome: string;

  @IsString()
  @IsOptional()
  cpf?: string;

  @IsString()
  @IsOptional()
  telefone?: string;

  @IsString()
  @IsNotEmpty({ message: 'O WhatsApp é obrigatório para envio de orçamentos' })
  whatsapp: string;

  @IsString()
  @IsOptional()
  observacoes?: string;
}
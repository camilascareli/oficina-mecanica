import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';

@Injectable()
export class ClientesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateClienteDto) {
    return this.prisma.cliente.create({
      data: dto,
    });
  }

  async findAll(unidadeId?: string) {
    return this.prisma.cliente.findMany({
      where: unidadeId ? { unidadeId } : undefined,
      include: {
        veiculos: true,
        _count: {
          select: { ordensServico: true },
        },
      },
      orderBy: { nome: 'asc' },
    });
  }

  async findOne(id: string) {
    const cliente = await this.prisma.cliente.findUnique({
      where: { id },
      include: {
        veiculos: true,
        ordensServico: {
          orderBy: { dataEntrada: 'desc' },
          include: { veiculo: true, itens: true },
        },
      },
    });

    if (!cliente) {
      throw new NotFoundException('Cliente não encontrado');
    }

    return cliente;
  }
}
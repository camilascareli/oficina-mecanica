import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateVeiculoDto } from './dto/create-veiculo.dto';

@Injectable()
export class VeiculosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateVeiculoDto) {
    const placaNormalizada = dto.placa.toUpperCase().replace(/[^A-Z0-9]/g, '');

    const existente = await this.prisma.veiculo.findUnique({
      where: { placa: placaNormalizada },
    });

    if (existente) {
      throw new ConflictException(`Já existe um veículo cadastrado com a placa ${placaNormalizada}`);
    }

    return this.prisma.veiculo.create({
      data: {
        ...dto,
        placa: placaNormalizada,
      },
      include: { cliente: true },
    });
  }

  async findByPlaca(placa: string) {
    const placaNormalizada = placa.toUpperCase().replace(/[^A-Z0-9]/g, '');

    const veiculo = await this.prisma.veiculo.findUnique({
      where: { placa: placaNormalizada },
      include: {
        cliente: true,
        ordensServico: {
          orderBy: { dataEntrada: 'desc' },
          include: { itens: true },
        },
      },
    });

    if (!veiculo) {
      throw new NotFoundException(`Veículo com placa ${placaNormalizada} não encontrado`);
    }

    return veiculo;
  }

  async findAll() {
    return this.prisma.veiculo.findMany({
      include: { cliente: true },
      orderBy: { placa: 'asc' },
    });
  }
}
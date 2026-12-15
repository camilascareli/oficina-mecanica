import { Injectable, NotFoundException } from '@nestjs/common';
import { StatusOS } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateOrdemServicoDto, CreateOsItemDto } from './dto/create-ordem-servico.dto';
import { UpdateOrdemServicoDto } from './dto/update-ordem-servico.dto';

@Injectable()
export class OrdensServicoService {
  constructor(private readonly prisma: PrismaService) {}

  private calcularTotal(
    itens: Array<{ quantidade: number; valorUnitario: number | { toString(): string } }>,
    desconto = 0,
  ): number {
    const subtotal = itens.reduce((acc, item) => {
      const unit = typeof item.valorUnitario === 'number' ? item.valorUnitario : Number(item.valorUnitario);
      return acc + item.quantidade * unit;
    }, 0);

    const totalComDesconto = subtotal - desconto;
    return Number((totalComDesconto > 0 ? totalComDesconto : 0).toFixed(2));
  }

  async create(dto: CreateOrdemServicoDto) {
    const itensPreparados = (dto.itens ?? []).map((item) => ({
      tipo: item.tipo,
      descricao: item.descricao,
      quantidade: item.quantidade ?? 1,
      valorUnitario: item.valorUnitario,
      custoUnitario: item.custoUnitario ?? 0,
      diasRetornoAviso: item.diasRetornoAviso,
    }));

    const desconto = dto.desconto ?? 0;
    const valorTotal = this.calcularTotal(itensPreparados, desconto);

    return this.prisma.$transaction(async (tx) => {
      await tx.veiculo.update({
        where: { id: dto.veiculoId },
        data: { kmAtual: dto.kmEntrada },
      });

      return tx.ordemServico.create({
        data: {
          unidadeId: dto.unidadeId,
          clienteId: dto.clienteId,
          veiculoId: dto.veiculoId,
          kmEntrada: dto.kmEntrada,
          queixaCliente: dto.queixaCliente,
          diagnosticoTecnico: dto.diagnosticoTecnico,
          prazoDias: dto.prazoDias,
          condicaoPagamento: dto.condicaoPagamento,
          desconto,
          valorTotal,
          observacoes: dto.observacoes,
          itens: itensPreparados.length > 0 ? { create: itensPreparados } : undefined,
        },
        include: {
          cliente: true,
          veiculo: true,
          itens: true,
          anexos: true,
        },
      });
    });
  }

  async findAll(unidadeId?: string, status?: StatusOS) {
    return this.prisma.ordemServico.findMany({
      where: {
        ...(unidadeId ? { unidadeId } : {}),
        ...(status ? { status } : {}),
      },
      include: {
        cliente: true,
        veiculo: true,
        itens: true,
      },
      orderBy: { dataEntrada: 'desc' },
    });
  }

  async findOne(id: string) {
    const os = await this.prisma.ordemServico.findUnique({
      where: { id },
      include: {
        unidade: true,
        cliente: true,
        veiculo: true,
        itens: true,
        anexos: true,
      },
    });

    if (!os) {
      throw new NotFoundException('Ordem de serviço não encontrada');
    }

    return os;
  }

  async update(id: string, dto: UpdateOrdemServicoDto) {
    const atual = await this.findOne(id);
    const desconto = dto.desconto !== undefined ? dto.desconto : Number(atual.desconto);
    const valorTotal = this.calcularTotal(atual.itens, desconto);

    return this.prisma.ordemServico.update({
      where: { id },
      data: {
        ...(dto.status !== undefined ? { status: dto.status } : {}),
        ...(dto.diagnosticoTecnico !== undefined ? { diagnosticoTecnico: dto.diagnosticoTecnico } : {}),
        ...(dto.prazoDias !== undefined ? { prazoDias: dto.prazoDias } : {}),
        ...(dto.condicaoPagamento !== undefined ? { condicaoPagamento: dto.condicaoPagamento } : {}),
        ...(dto.desconto !== undefined ? { desconto } : {}),
        ...(dto.observacoes !== undefined ? { observacoes: dto.observacoes } : {}),
        ...(dto.status === StatusOS.FINALIZADO && !atual.dataConclusao ? { dataConclusao: new Date() } : {}),
        valorTotal,
      },
      include: {
        cliente: true,
        veiculo: true,
        itens: true,
        anexos: true,
      },
    });
  }

  async addItem(id: string, itemDto: CreateOsItemDto) {
    const os = await this.findOne(id);

    await this.prisma.osItem.create({
      data: {
        osId: id,
        tipo: itemDto.tipo,
        descricao: itemDto.descricao,
        quantidade: itemDto.quantidade ?? 1,
        valorUnitario: itemDto.valorUnitario,
        custoUnitario: itemDto.custoUnitario ?? 0,
        diasRetornoAviso: itemDto.diasRetornoAviso,
      },
    });

    const atualizada = await this.findOne(id);
    const valorTotal = this.calcularTotal(atualizada.itens, Number(os.desconto));

    return this.prisma.ordemServico.update({
      where: { id },
      data: { valorTotal },
      include: {
        cliente: true,
        veiculo: true,
        itens: true,
        anexos: true,
      },
    });
  }
}

import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { StatusOS } from '@prisma/client';
import { OrdensServicoService } from './ordens-servico.service';
import { CreateOrdemServicoDto, CreateOsItemDto } from './dto/create-ordem-servico.dto';
import { UpdateOrdemServicoDto } from './dto/update-ordem-servico.dto';

@Controller('ordens-servico')
export class OrdensServicoController {
  constructor(private readonly ordensServicoService: OrdensServicoService) {}

  @Post()
  create(@Body() dto: CreateOrdemServicoDto) {
    return this.ordensServicoService.create(dto);
  }

  @Get()
  findAll(@Query('unidadeId') unidadeId?: string, @Query('status') status?: StatusOS) {
    return this.ordensServicoService.findAll(unidadeId, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordensServicoService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateOrdemServicoDto) {
    return this.ordensServicoService.update(id, dto);
  }

  @Post(':id/itens')
  addItem(@Param('id') id: string, @Body() itemDto: CreateOsItemDto) {
    return this.ordensServicoService.addItem(id, itemDto);
  }
}

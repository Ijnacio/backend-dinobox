import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';
import { UpdateEncomiendaDto } from './dto/update-encomienda.dto';
import { Encomienda, EstadoEncomienda } from './entities/encomienda.entity';

@Injectable()
export class EncomiendaService {
  constructor(
    @InjectRepository(Encomienda)
    private encomiendaRepo: Repository<Encomienda>,
  ) {}

  // Función auxiliar para generar código (Ej: DINO-X9Z1)
  private generarCodigo(): string {
    return 'DINO-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  }

  async create(createDto: CreateEncomiendaDto) {
    const nueva = this.encomiendaRepo.create({
      ...createDto,
      codigoSeguimiento: this.generarCodigo(),
      estado: EstadoEncomienda.RECEPCION,
    });
    return await this.encomiendaRepo.save(nueva);
  }

  async findAll() {
    return await this.encomiendaRepo.find();
  }

  async findOneByCodigo(codigo: string) {
    const encomienda = await this.encomiendaRepo.findOneBy({ codigoSeguimiento: codigo });
    if (!encomienda) throw new NotFoundException(`Encomienda ${codigo} no encontrada`);
    return encomienda;
  }

  async findOne(id: number) {
    const encomienda = await this.encomiendaRepo.findOneBy({ id });
    if (!encomienda) {
      throw new NotFoundException(`Encomienda #${id} no encontrada`);
    }
    return encomienda;
  }

  async update(id: number, updateDto: UpdateEncomiendaDto) {
    const encomienda = await this.encomiendaRepo.findOneBy({ id });
    if (!encomienda) throw new NotFoundException('No encontrado');
    
    const actualizada = Object.assign(encomienda, updateDto);
    return await this.encomiendaRepo.save(actualizada);
  }
}

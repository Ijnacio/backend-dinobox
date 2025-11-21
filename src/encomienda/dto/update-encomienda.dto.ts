import { PartialType } from '@nestjs/mapped-types';
import { CreateEncomiendaDto } from './create-encomienda.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { EstadoEncomienda } from '../entities/encomienda.entity'; // <--- Importamos el Enum

export class UpdateEncomiendaDto extends PartialType(CreateEncomiendaDto) {
  // Agregamos manualmente el campo estado porque no existía en el CreateDto
  @IsOptional()
  @IsEnum(EstadoEncomienda)
  estado?: EstadoEncomienda;
}
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
} from '@nestjs/common';
import { EncomiendaService } from './encomienda.service';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';
import { UpdateEncomiendaDto } from './dto/update-encomienda.dto';
import { AuthGuard } from '../auth/auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'; // <--- Importado correctamente

@ApiTags('Encomiendas') // <--- 1. AGREGADO: Agrupa esto en Swagger con título
@Controller('encomienda')
export class EncomiendaController {
  constructor(private readonly encomiendaService: EncomiendaService) {}

  @Post()
  create(@Body() createEncomiendaDto: CreateEncomiendaDto) {
    return this.encomiendaService.create(createEncomiendaDto);
  }

  @Get()
  findAll() {
    return this.encomiendaService.findAll();
  }

  @Get('seguimiento/:codigo')
  findOneByCodigo(@Param('codigo') codigo: string) {
    return this.encomiendaService.findOneByCodigo(codigo);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.encomiendaService.findOne(+id);
  }

  // ESTA ES LA RUTA A PROTEGER
  @ApiBearerAuth() // <--- 2. AGREGADO: Muestra el candado en Swagger
  @UseGuards(AuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEncomiendaDto: UpdateEncomiendaDto) {
    return this.encomiendaService.update(+id, updateEncomiendaDto);
  }
}
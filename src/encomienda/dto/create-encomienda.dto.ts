import { IsString, IsNotEmpty } from 'class-validator';

export class CreateEncomiendaDto {
  @IsString() @IsNotEmpty()
  descripcion: string;

  @IsString() @IsNotEmpty()
  origen: string;

  @IsString() @IsNotEmpty()
  destino: string;
}

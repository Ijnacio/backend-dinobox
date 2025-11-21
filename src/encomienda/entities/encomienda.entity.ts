import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum EstadoEncomienda {
  RECEPCION = 'En Recepción',
  DESPACHO = 'En Despacho',
  TRANSITO = 'En Tránsito',
  ENTREGADO = 'Entregado',
}

@Entity('encomiendas')
export class Encomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  codigoSeguimiento: string;

  @Column()
  descripcion: string;

  @Column()
  origen: string;

  @Column()
  destino: string;

  @Column({
    type: 'enum',
    enum: EstadoEncomienda,
    default: EstadoEncomienda.RECEPCION,
  })
  estado: EstadoEncomienda;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

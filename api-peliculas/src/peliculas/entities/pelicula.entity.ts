import { Actor } from '../../actores/entities/actor.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('peliculas')
export class Pelicula {
  @PrimaryGeneratedColumn()
  pelicula_id!: number;

  @Column({ length: 150 })
  titulo!: string;

  @Column({ length: 100 })
  genero!: string;

  @Column()
  anio!: number;

  @Column({ length: 150 })
  director!: string;

  @ManyToMany(() => Actor, (actor) => actor.peliculas)
  @JoinTable({
    name: 'peliculas_actores',
    joinColumn: {
      name: 'pelicula_id',
      referencedColumnName: 'pelicula_id',
    },
    inverseJoinColumn: {
      name: 'actor_id',
      referencedColumnName: 'actor_id',
    },
  })
  actores!: Actor[];
}

import { Pelicula } from '../../peliculas/entities/pelicula.entity';
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('actores')
export class Actor {
  @PrimaryGeneratedColumn()
  actor_id!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ length: 100 })
  apellido!: string;

  @Column({ type: 'date' })
  fecha_nacimiento!: Date;

  @Column({ length: 100 })
  nacionalidad!: string;

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.actores)
  peliculas!: Pelicula[];
}

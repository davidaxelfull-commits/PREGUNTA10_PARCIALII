import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PeliculasService } from './peliculas.service';
import { PeliculasController } from './peliculas.controller';
import { Pelicula } from './entities/pelicula.entity';
import { Actor } from '../actores/entities/actor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pelicula, Actor])],
  controllers: [PeliculasController],
  providers: [PeliculasService],
})
export class PeliculasModule {}

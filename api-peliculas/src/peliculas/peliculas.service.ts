import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Actor } from '../actores/entities/actor.entity';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';
import { Pelicula } from './entities/pelicula.entity';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
    @InjectRepository(Actor)
    private readonly actorRepository: Repository<Actor>,
  ) {}

  async create(createPeliculaDto: CreatePeliculaDto): Promise<Pelicula> {
    const pelicula = this.peliculaRepository.create(createPeliculaDto);
    return this.peliculaRepository.save(pelicula);
  }

  async findAll(): Promise<Pelicula[]> {
    return this.peliculaRepository.find({
      relations: { actores: true },
      order: { pelicula_id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Pelicula> {
    const pelicula = await this.peliculaRepository.findOne({
      where: { pelicula_id: id },
      relations: { actores: true },
    });
    if (!pelicula) {
      throw new NotFoundException('Pelicula no encontrada');
    }
    return pelicula;
  }

  async update(
    id: number,
    updatePeliculaDto: UpdatePeliculaDto,
  ): Promise<Pelicula> {
    const pelicula = await this.findOne(id);
    Object.assign(pelicula, updatePeliculaDto);
    return this.peliculaRepository.save(pelicula);
  }

  async remove(id: number): Promise<{ message: string }> {
    const pelicula = await this.findOne(id);
    await this.peliculaRepository.remove(pelicula);
    return { message: 'ok' };
  }

  async asignarActores(id: number, actoresIds: number[]): Promise<Pelicula> {
    const pelicula = await this.findOne(id);
    const actores = await this.actorRepository.find({
      where: { actor_id: In(actoresIds || []) },
    });
    pelicula.actores = actores;
    return this.peliculaRepository.save(pelicula);
  }
}

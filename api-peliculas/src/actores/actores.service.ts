import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateActorDto } from './dto/create-actor.dto';
import { UpdateActorDto } from './dto/update-actor.dto';
import { Actor } from './entities/actor.entity';

@Injectable()
export class ActoresService {
  constructor(
    @InjectRepository(Actor)
    private readonly actorRepository: Repository<Actor>,
  ) {}

  async create(createActorDto: CreateActorDto): Promise<Actor> {
    const actor = this.actorRepository.create(createActorDto);
    return this.actorRepository.save(actor);
  }

  async findAll(): Promise<Actor[]> {
    return this.actorRepository.find({
      relations: { peliculas: true },
      order: { actor_id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Actor> {
    const actor = await this.actorRepository.findOne({
      where: { actor_id: id },
      relations: { peliculas: true },
    });
    if (!actor) {
      throw new NotFoundException('Actor no encontrado');
    }
    return actor;
  }

  async update(id: number, updateActorDto: UpdateActorDto): Promise<Actor> {
    const actor = await this.findOne(id);
    Object.assign(actor, updateActorDto);
    return this.actorRepository.save(actor);
  }

  async remove(id: number): Promise<{ message: string }> {
    const actor = await this.findOne(id);
    await this.actorRepository.remove(actor);
    return { message: 'ok' };
  }
}

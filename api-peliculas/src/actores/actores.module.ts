import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActoresService } from './actores.service';
import { ActoresController } from './actores.controller';
import { Actor } from './entities/actor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Actor])],
  controllers: [ActoresController],
  providers: [ActoresService],
})
export class ActoresModule {}

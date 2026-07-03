import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ActoresService } from './actores.service';
import { CreateActorDto } from './dto/create-actor.dto';
import { UpdateActorDto } from './dto/update-actor.dto';

@Controller('actores')
export class ActoresController {
  constructor(private readonly actoresService: ActoresService) {}

  @Post()
  create(@Body() createActorDto: CreateActorDto) {
    return this.actoresService.create(createActorDto);
  }

  @Get()
  findAll() {
    return this.actoresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.actoresService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateActorDto: UpdateActorDto) {
    return this.actoresService.update(+id, updateActorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.actoresService.remove(+id);
  }
}

import { IsDateString, IsString, MaxLength } from 'class-validator';

export class CreateActorDto {
  @IsString()
  @MaxLength(100)
  nombre!: string;

  @IsString()
  @MaxLength(100)
  apellido!: string;

  @IsDateString()
  fecha_nacimiento!: string;

  @IsString()
  @MaxLength(100)
  nacionalidad!: string;
}

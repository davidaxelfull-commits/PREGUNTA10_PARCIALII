import { IsInt, IsString, MaxLength, Min } from 'class-validator';

export class CreatePeliculaDto {
  @IsString()
  @MaxLength(150)
  titulo!: string;

  @IsString()
  @MaxLength(100)
  genero!: string;

  @IsInt()
  @Min(1888)
  anio!: number;

  @IsString()
  @MaxLength(150)
  director!: string;
}

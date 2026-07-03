import { Actor } from './actor';

export interface Pelicula {
  pelicula_id?: number;
  titulo: string;
  genero: string;
  anio: number;
  director: string;
  actores?: Actor[];
}

import { Pelicula } from './pelicula';

export interface Actor {
  actor_id?: number;
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  nacionalidad: string;
  peliculas?: Pelicula[];
}

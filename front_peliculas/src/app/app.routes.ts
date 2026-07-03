import { Routes } from '@angular/router';
import { ListarPeliculas } from './features/peliculas/listar-peliculas/listar-peliculas';
import { CrearPelicula } from './features/peliculas/crear-pelicula/crear-pelicula';
import { EditarPelicula } from './features/peliculas/editar-pelicula/editar-pelicula';
import { AsignarActores } from './features/peliculas/asignar-actores/asignar-actores';
import { ListarActores } from './features/actores/listar-actores/listar-actores';
import { CrearActor } from './features/actores/crear-actor/crear-actor';
import { EditarActor } from './features/actores/editar-actor/editar-actor';

export const routes: Routes = [
  { path: '', redirectTo: 'peliculas', pathMatch: 'full' },
  { path: 'peliculas', component: ListarPeliculas },
  { path: 'peliculas/nuevo', component: CrearPelicula },
  { path: 'peliculas/editar/:id', component: EditarPelicula },
  { path: 'peliculas/asignar/:id', component: AsignarActores },
  { path: 'actores', component: ListarActores },
  { path: 'actores/nuevo', component: CrearActor },
  { path: 'actores/editar/:id', component: EditarActor },
  { path: '**', redirectTo: 'peliculas' },
];

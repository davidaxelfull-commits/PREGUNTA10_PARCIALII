import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Actor } from '../../../core/interfaces/actor';
import { Pelicula } from '../../../core/interfaces/pelicula';
import { ActorService } from '../../../core/services/actor.service';
import { PeliculaService } from '../../../core/services/pelicula.service';

@Component({
  selector: 'app-asignar-actores',
  imports: [CommonModule, RouterLink],
  templateUrl: './asignar-actores.html',
  styleUrl: './asignar-actores.css',
})
export class AsignarActores {
  private readonly peliculaService = inject(PeliculaService);
  private readonly actorService = inject(ActorService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  idPelicula = Number(this.route.snapshot.paramMap.get('id'));
  pelicula?: Pelicula;
  listaActores: Actor[] = [];
  actoresSeleccionados: number[] = [];

  constructor() {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.peliculaService.uno(this.idPelicula).subscribe({
      next: (pelicula) => {
        this.pelicula = pelicula;
        this.actoresSeleccionados = pelicula.actores?.map((actor) => actor.actor_id || 0) || [];
      },
      error: (error) => console.log(error),
    });

    this.actorService.todos().subscribe({
      next: (actores) => {
        this.listaActores = actores;
      },
      error: (error) => console.log(error),
    });
  }

  estaSeleccionado(id: number | undefined): boolean {
    return !!id && this.actoresSeleccionados.includes(id);
  }

  cambiarSeleccion(id: number | undefined, event: Event): void {
    if (!id) {
      return;
    }
    const input = event.target as HTMLInputElement;
    if (input.checked) {
      this.actoresSeleccionados.push(id);
    } else {
      this.actoresSeleccionados = this.actoresSeleccionados.filter((actorId) => actorId !== id);
    }
  }

  guardar(): void {
    this.peliculaService.asignarActores(this.idPelicula, this.actoresSeleccionados).subscribe({
      next: () => this.router.navigate(['/peliculas']),
      error: (error) => console.log(error),
    });
  }
}

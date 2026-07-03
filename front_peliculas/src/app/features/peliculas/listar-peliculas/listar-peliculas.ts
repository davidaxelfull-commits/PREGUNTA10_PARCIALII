import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pelicula } from '../../../core/interfaces/pelicula';
import { PeliculaService } from '../../../core/services/pelicula.service';

@Component({
  selector: 'app-listar-peliculas',
  imports: [CommonModule, RouterLink],
  templateUrl: './listar-peliculas.html',
  styleUrl: './listar-peliculas.css',
})
export class ListarPeliculas implements OnInit {
  private readonly peliculaService = inject(PeliculaService);
  listaPeliculas: Pelicula[] = [];

  ngOnInit(): void {
    this.cargarPeliculas();
  }

  cargarPeliculas(): void {
    this.peliculaService.todos().subscribe({
      next: (peliculas) => {
        this.listaPeliculas = peliculas;
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  eliminar(id: number | undefined): void {
    if (!id) {
      return;
    }
    if (!confirm('Desea eliminar la pelicula?')) {
      return;
    }
    this.peliculaService.eliminar(id).subscribe({
      next: () => this.cargarPeliculas(),
      error: (error) => console.log(error),
    });
  }
}

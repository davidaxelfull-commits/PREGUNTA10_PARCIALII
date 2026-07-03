import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Pelicula } from '../../../core/interfaces/pelicula';
import { PeliculaService } from '../../../core/services/pelicula.service';

@Component({
  selector: 'app-crear-pelicula',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './crear-pelicula.html',
  styleUrl: './crear-pelicula.css',
})
export class CrearPelicula {
  private readonly fb = inject(FormBuilder);
  private readonly peliculaService = inject(PeliculaService);
  private readonly router = inject(Router);

  frmPelicula = this.fb.group({
    titulo: new FormControl('', Validators.required),
    genero: new FormControl('', Validators.required),
    anio: new FormControl(2026, Validators.required),
    director: new FormControl('', Validators.required),
  });

  guardar(): void {
    const pelicula = this.frmPelicula.value as Pelicula;
    this.peliculaService.nuevo(pelicula).subscribe({
      next: () => this.router.navigate(['/peliculas']),
      error: (error) => console.log(error),
    });
  }
}

import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Pelicula } from '../../../core/interfaces/pelicula';
import { PeliculaService } from '../../../core/services/pelicula.service';

@Component({
  selector: 'app-editar-pelicula',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './editar-pelicula.html',
  styleUrl: './editar-pelicula.css',
})
export class EditarPelicula {
  private readonly fb = inject(FormBuilder);
  private readonly peliculaService = inject(PeliculaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  idPelicula = Number(this.route.snapshot.paramMap.get('id'));

  frmPelicula = this.fb.group({
    titulo: new FormControl('', Validators.required),
    genero: new FormControl('', Validators.required),
    anio: new FormControl(2026, Validators.required),
    director: new FormControl('', Validators.required),
  });

  constructor() {
    this.cargarPelicula();
  }

  cargarPelicula(): void {
    this.peliculaService.uno(this.idPelicula).subscribe({
      next: (pelicula) => this.frmPelicula.patchValue(pelicula),
      error: (error) => console.log(error),
    });
  }

  guardar(): void {
    const pelicula = this.frmPelicula.value as Pelicula;
    this.peliculaService.actualizar(this.idPelicula, pelicula).subscribe({
      next: () => this.router.navigate(['/peliculas']),
      error: (error) => console.log(error),
    });
  }
}

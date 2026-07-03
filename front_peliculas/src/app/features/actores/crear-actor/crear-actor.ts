import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Actor } from '../../../core/interfaces/actor';
import { ActorService } from '../../../core/services/actor.service';

@Component({
  selector: 'app-crear-actor',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './crear-actor.html',
  styleUrl: './crear-actor.css',
})
export class CrearActor {
  private readonly fb = inject(FormBuilder);
  private readonly actorService = inject(ActorService);
  private readonly router = inject(Router);

  frmActor = this.fb.group({
    nombre: new FormControl('', Validators.required),
    apellido: new FormControl('', Validators.required),
    fecha_nacimiento: new FormControl('', Validators.required),
    nacionalidad: new FormControl('', Validators.required),
  });

  guardar(): void {
    const actor = this.frmActor.value as Actor;
    this.actorService.nuevo(actor).subscribe({
      next: () => this.router.navigate(['/actores']),
      error: (error) => console.log(error),
    });
  }
}
